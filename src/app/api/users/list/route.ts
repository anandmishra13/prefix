import { NextRequest, NextResponse } from 'next/server';
import { ListUsersRequestSchema } from './models';
import { ExecuteListUsers } from './list_users';

export async function POST(request: NextRequest) {
    try {
        const rawParams = await request.json()

        const reqJson = ListUsersRequestSchema.parse(rawParams);

        const [res, statusCode] = await ExecuteListUsers(reqJson);

        return NextResponse.json(res, { status: statusCode });
    }catch (error) {
        const message = 'Error fetching Users data!';

        console.error(message, error);//tracback todo
        
        return NextResponse.json(
            { message: message, error: error, traceback: error instanceof Error ? error.stack : null },
            { status: 400 }
        );
    }
}