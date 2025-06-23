// app/api/upload/route.ts
import { NextRequest, NextResponse } from "next/server";
import { processUploadedCFCOFile } from "./uplode_lookup_entries";

export async function POST(request: NextRequest) {
  try {
    debugger;
    const formData = await request.formData();
    const file = formData.get("file");
    const lookup_version = formData.get("lookup_version");

    const result = await processUploadedCFCOFile(
      file as Blob,
      lookup_version as string,
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error uploading CFCO file:", error);
    return NextResponse.json(
      {
        error: "Error uploading CFCO file",
        traceback: error instanceof Error ? error.stack : null,
      },
      { status: 500 },
    );
  }
}
