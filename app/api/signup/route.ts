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

        if (!username || !password) {
            return NextResponse.json(
                { message: 'Username and password are required' },
                { status: 400 }
            );
        }

        const existingUser = await User.findOne({ where: { username } });
        if (existingUser) {
            return NextResponse.json(
                { message: 'User already exists' },
                { status: 409 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            username,
            password: hashedPassword,
        });

        const token = signJwt({ id: newUser.id, username: newUser.username });

        return NextResponse.json(
            {
                message: 'User created successfully',
                user: { id: newUser.id, username: newUser.username },
                token
            },
            { status: 201 }
        );
    } catch (error) {
        console.error('Signup error:', error);
        return NextResponse.json(
            { message: 'Internal server error' },
            { status: 500 }
        );
    }
}
