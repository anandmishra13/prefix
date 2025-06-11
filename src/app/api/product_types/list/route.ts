import { NextRequest, NextResponse } from 'next/server';
import { ListProductTypesRequestSchema } from './models';
import { ExecuteListProductTypes } from './list_product_types';

export async function POST(request: NextRequest) {
    try {
        const rawParams = await request.json()

        const reqJson = ListProductTypesRequestSchema.parse(rawParams);

        const [res, statusCode] = await ExecuteListProductTypes(reqJson);

        return NextResponse.json(res, { status: statusCode });
    }catch (error) {
        const message = 'Error fetching product types!';

        console.error(message, error);
        
        return NextResponse.json(
            { message: message, error: error, traceback: error instanceof Error ? error.stack : null },
            { status: 400 }
        );
    }
}