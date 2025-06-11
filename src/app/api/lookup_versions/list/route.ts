import { NextRequest, NextResponse } from 'next/server';
import { ListLookupVersionsRequestSchema } from './models';
import { ExecuteListLookupVersions } from './list_lookup_versions';

export async function POST(request: NextRequest) {
    try {
        const rawParams = await request.json()

        const reqJson = ListLookupVersionsRequestSchema.parse(rawParams);

        const [res, statusCode] = await ExecuteListLookupVersions(reqJson);

        return NextResponse.json(res, { status: statusCode });
    }catch (error) {
        const message = 'Error fetching CF-CO Versions!';

        console.error(message, error);//tracback todo
        
        return NextResponse.json(
            { message: message, error: error, traceback: error instanceof Error ? error.stack : null },
            { status: 400 }
        );
    }
}