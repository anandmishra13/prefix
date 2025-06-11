import { NextRequest, NextResponse } from 'next/server';
import { ListLookupEntriesRequestSchema } from './models';
import { ExecuteListProductEntries } from './list_lookup_entries';

export async function POST(request: NextRequest) {
    try {
        const rawParams = await request.json()

        const reqJson = ListLookupEntriesRequestSchema.parse(rawParams);

        const [res, statusCode] = await ExecuteListProductEntries(reqJson);

        return NextResponse.json(res, { status: statusCode });
    }catch (error) {
        const message = `Error fetching CF-CO's!`;

        console.error(message, error);//tracback todo
        
        return NextResponse.json(
            { message: message, error: error, traceback: error instanceof Error ? error.stack : null },
            { status: 400 }
        );
    }
}