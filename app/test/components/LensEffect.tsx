

export default function LensEffect() {
    return (
        <div className="absolute inset-0 z-25 pointer-events-none">
            <div className="lgs-lens">
                <div
                    className="lgs"
                    style={{
                        "--screen-pulse-fade-ms": "2000ms",
                        "--screen-pulse-fade-ease": "cubic-bezier(0.55, 0.085, 0.68, 0.53)",
                    } as React.CSSProperties}
                >
                    {/* len here */}
                </div>
            </div>
        </div>
    )
}
