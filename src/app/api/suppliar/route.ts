import { NextResponse } from 'next/server';
import { query } from '@/lib/db'; // Adjust this import as needed


// get data from the database vai get method
export async function GET() {
  try {
    const rows = await query<{ id: number;  }>(
      "SELECT * FROM suppliers"
    );
    return NextResponse.json(rows);
  } catch (err: any) {
    console.error("DB error:", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}


export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('Received data:', body);

    const { fname, lname, email, contact_details, certification, com_address, com_website, country, 
      since, legal_source, product_deals, tax_id, vendor_type } = body;

    if (!fname || !lname || !email || !contact_details || !product_deals || !com_address || !country || !since || !vendor_type || !legal_source || !tax_id) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const contactArray = contact_details.split(',').map(num => num.trim());
    const productArray = product_deals.split(',').map(item => item.trim());
    const certifiedArray = certification.split(',').map(item => item.trim());

    const contacts = JSON.stringify(contactArray);
    const products = JSON.stringify(productArray);
    const certified = JSON.stringify(certifiedArray);

    console.log(' Processed contacts:', contacts);
    console.log(' Processed products:', products);
    console.log(' Processed certifications:', certified);

    const result = await query( 
      `INSERT INTO suppliers (fname, lname, email, phone, com_address, website, country, vendor_type, legal_source, products, tax_id, certified, since ) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [ fname, lname, email, contacts, com_address, com_website, country, vendor_type, legal_source, products, tax_id, certified, since ]
    );

    return NextResponse.json({
      message: 'Supplier record saved',
      insertId: (result as any).insertId,
    });

  } catch (err: any) {
    console.error(' Server error:', err.message);
    console.error(err.stack);

    return NextResponse.json(
      { error: 'Internal Server Error', detail: err.message },
      { status: 500 }
    );
  }
}