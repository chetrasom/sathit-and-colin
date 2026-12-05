export type InvitationData = {
    groomName: string;
    brideName: string;
    date: string; // ISO format: "2027-03-14"
    venue: string;
    mapUrl: string; // Google Maps link
    couplePhoto: string; // path or URL of the couple photo
    message: string;
    galleryPhotos: string[]; // list of photo paths, in display order

    groomPhoto: string;
    bridePhoto: string;
};