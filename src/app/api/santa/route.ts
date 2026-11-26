import { NextResponse } from 'next/server';
import santaData from '@/data/santa_data.json';

// GET: Returns list of participants (without revealing matches)
export async function GET() {
  const publicParticipants = santaData.participants.map(p => ({
    id: p.id,
    name: p.name,
  }));

  return NextResponse.json({
    participants: publicParticipants,
  });
}

// POST: Reveals the secret match for a specific participant
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { participantId } = body;

    if (!participantId) {
      return NextResponse.json({ error: 'Falta el identificador del participante' }, { status: 400 });
    }

    const match = santaData.draw.find(d => d.giverId === String(participantId));

    if (!match) {
      return NextResponse.json({ error: 'Participante no encontrado en el sorteo' }, { status: 404 });
    }

    return NextResponse.json({
      giverName: match.giverName,
      receiverName: match.receiverName,
      receiverGift: match.receiverGift,
      receiverGiftImage: match.receiverGiftImage,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Error procesando la solicitud' }, { status: 500 });
  }
}
