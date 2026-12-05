// # Template
import WeddingFloral from "@/templates/wedding-floral"

// # Constant data
import { defaultData } from "@/templates/wedding-floral/config"

export default async function PreviewPage() {
    // await new Promise((r) => setTimeout(r, 3000)); // fake slow server, remove after the test
    
    return (
        <WeddingFloral data={defaultData} />
    )
}
