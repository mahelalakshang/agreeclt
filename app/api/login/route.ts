
import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import User from '@/lib/models/User';
import sequelize from '@/lib/sequelize';
import { signJwt } from '@/lib/jwt';

// Ensure DB connection
sequelize.sync();

export async function POST(req: Request) {
    try {
        const { username, password } = await req.json();
        console.log(username, password);
        if (!username || !password) {
            return NextResponse.json(
                { message: 'Username and password are required' },
                { status: 400 }
            );
        }

        const user = await User.findOne({ where: { username } });
        if (!user) {
            return NextResponse.json(
                { message: 'Invalid username or password' },
                { status: 401 }
            );
        }

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return NextResponse.json(
                { message: 'Invalid username or password' },
                { status: 401 }
            );
        }

        const token = signJwt({ id: user.id, username: user.username });

        return NextResponse.json(
            {
                message: 'Login successful',
                user: { id: user.id, username: user.username },
                token
            },
            { status: 200 }
        );
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { message: 'Internal server error' },
            { status: 500 }
        );
    }
}
