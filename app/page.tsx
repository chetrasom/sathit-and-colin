// # Template
import WeddingFloral from "@/templates/wedding-floral"
import { defaultData } from "@/templates/wedding-floral/config"

export default async function PreviewPage() {
    return (
        <WeddingFloral data={defaultData} />
    )
}
