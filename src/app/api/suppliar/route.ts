import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('Received data:', body);

    const {
      fname,
      lname,
      email,
      contact_details,
      certification,
      com_address,
      com_website,
      country,
      since,
      legal_source,
      product_deals,
      tax_id,
      vendor_type
    } = body;

    // Required field validation
    if (
      !fname || !lname || !email || !contact_details || !product_deals || !com_address ||
      !country || !since || !vendor_type || !legal_source || !tax_id
    ) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    //  Convert comma-separated fields to arrays
    const contactArray = contact_details.split(',').map(num => num.trim());
    const productArray = product_deals.split(',').map(item => item.trim());
    const certifiedArray = certification ? certification.split(',').map(item => item.trim()) : [];

    //  Convert arrays to JSON strings for storage
    const contacts = JSON.stringify(contactArray);
    const products = JSON.stringify(productArray);
    const certified = JSON.stringify(certifiedArray);

    //  Save to database using Prisma
    const result = await prisma.suppliers.create({
      data: {
        fname,
        lname,
        email,
        phone: contacts,
        com_address,
        website: com_website,
        country,
        vendor_type,
        legal_source,
        products,
        tax_id,
        certified,
        since
      }
    });

    return NextResponse.json({
      message: 'Supplier record saved',
      insertId: result.id,
    });

  } catch (err: any) {
    console.error('Server error:', err.message);
    console.error(err.stack);

    return NextResponse.json(
      { error: 'Internal Server Error', detail: err.message },
      { status: 500 }
    );
  }
}
