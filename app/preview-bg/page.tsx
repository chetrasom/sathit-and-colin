import ShowcaseFrame from "@/templates/wedding-floral/components/ShowcaseFrame";
import DecorationBackground from "@/templates/wedding-floral/components/DecorationBackground";
export default function PreviewBg() {
    return (
        <ShowcaseFrame>
            <DecorationBackground
                // color="#fdf2f4"
                // videoSrc="/templates/wedding-floral/bg-video.mp4"
                imageSrc="/templates/wedding-floral/cover-bg-02.webp"
            />
        </ShowcaseFrame>
    );
}