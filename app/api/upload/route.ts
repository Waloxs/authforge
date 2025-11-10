import { NextResponse } from "next/server";
import prisma from "../../lib/prisma";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const userId = formData.get("userId") as string;

    if (!file || !userId) {
      return NextResponse.json({ error: "Arquivo ou ID ausente" }, { status: 400 });
    }


    /////////// convertendo o arquivo em base64
    //O navegador e o JSON só entendem texto
    //e a imagem é binário (bytes)
    //O Base64 converte esses bytes em texto legível

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = `data:${file.type};base64,${buffer.toString("base64")}`;

    const updated = await prisma.user.update({
      where: { id: userId },
      data: { image: base64 },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Erro ao processar upload:", error);
    return NextResponse.json({ error: "Erro no upload" }, { status: 500 });
  }
}
