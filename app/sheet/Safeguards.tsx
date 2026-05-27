import CheckboxOpt from "@/components/checkboxOption";
import CustomSection from "@/components/section";

export default function Safeguards() {
    return (
        <CustomSection title="Salvaguardas">
                <div className="mx-5 flex flex-col gap-2">
                    <CheckboxOpt name="Força" result="+6"></CheckboxOpt>
                    <CheckboxOpt name="Destreza"></CheckboxOpt>
                    <CheckboxOpt name="Constituição"></CheckboxOpt>
                    <CheckboxOpt name="Inteligência"></CheckboxOpt>
                    <CheckboxOpt name="Sabedoria"></CheckboxOpt>
                    <CheckboxOpt name="Carisma"></CheckboxOpt>
                </div>
        </CustomSection>
    )
}

