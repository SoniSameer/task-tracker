export function GET() {
    return Response.json({ status: "broken" }, { status: 500 });
}