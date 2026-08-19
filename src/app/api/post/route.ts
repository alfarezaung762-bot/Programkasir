import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET() {
    const postPertama = await prisma.post.findFirst();

    return NextResponse.json(postPertama);

}

export async function DELETE() {
    const postDelete = await prisma.post.deleteMany({});
    return NextResponse.json(postDelete);
}

export async function POST(request: Request) {
    const menambah = await request.json();
    const paket = await prisma.post.create({
        data: {
            title: menambah.title
        }
    });
    return NextResponse.json(paket);

}