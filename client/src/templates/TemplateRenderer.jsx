
import MinimalistTemplate from "./MinimalistTemplate";
import CyberpunkTemplate from "./CyberpunkTemplate";

const templateMap = {
    minimalist: MinimalistTemplate,
    cyberpunk: CyberpunkTemplate,
};

function TemplateRenderer({ portfolio }) {
    if (!portfolio || !portfolio.user) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading portfolio...
            </div>
        );
    }

    const templateId = portfolio.user.templateId;

    const SelectedTemplate =
        templateMap[templateId] || MinimalistTemplate;

    return <SelectedTemplate portfolio={portfolio} />;
}

export default TemplateRenderer;
