
export default function NotFound() {
    return (
        <div style={{
            minHeight: "100vh",
            background: "#000",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center"
        }}>
            <h1 style={{ fontSize: "80px" }}>404</h1>
            <h2>Page Not Found</h2>
            <a href="/" style={{ color: "#fff", marginTop: "20px" }}>
                Go Home
            </a>
        </div>
    );
}
