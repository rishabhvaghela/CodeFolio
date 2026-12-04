
import MinimalistTemplate from "./MinimalistTemplate";
import CyberpunkTemplate from "./CyberpunkTemplate";

const templateMap = {
    minimalist: MinimalistTemplate,
    cyberpunk: CyberpunkTemplate,
};

function TemplateRenderer({ portfolio }) {
    if (!portfolio || !portfolio.user) {
        return (
            <main className="min-h-screen min-h-[100svh] w-full flex items-center justify-center px-4 py-8 text-center">
                <p className="text-sm sm:text-base">
                    Loading portfolio...
                </p>
            </main>
        );
    }

    const templateId = portfolio.user.templateId;

    const SelectedTemplate =
        templateMap[templateId] || MinimalistTemplate;

    return <SelectedTemplate portfolio={portfolio} />;
}

export default TemplateRenderer;
