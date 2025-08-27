import { put } from "@vercel/blob"
import { NextResponse } from "next/server"

export async function POST(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url)
  const filename = searchParams.get("filename")

  if (!filename) {
    return NextResponse.json({ error: "Filename is required" }, { status: 400 })
  }

  if (!request.body) {
    return NextResponse.json({ error: "Request body is empty" }, { status: 400 })
  }

  try {
    const blob = await put(filename, request.body, {
      access: "public",
      addRandomSuffix: true, // This prevents filename conflicts
    })

    console.log("Successfully uploaded to Vercel Blob:", blob.url)

    return NextResponse.json({
      url: blob.url,
      pathname: blob.pathname,
      size: blob.size,
      uploadedAt: blob.uploadedAt,
    })
  } catch (error) {
    console.error("Error uploading to Vercel Blob:", error)
    return NextResponse.json(
      {
        error: "Failed to upload image",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
