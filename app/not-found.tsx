import Link from 'next/link'
 
export default function NotFound() {
    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold">Not Found</h2>
            <p className="text-muted-forground">Could not find requested resource</p>
            <Link href="/">Return Home</Link>
        </div>
    )
}