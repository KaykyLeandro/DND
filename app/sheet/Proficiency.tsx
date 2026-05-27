import CheckboxOpt from "@/components/checkboxOption";
import CustomSection from "@/components/section";

export default function Proficiencies() {
    return (
        <CustomSection title="Proeficiências">
            <div className="mx-5 flex flex-col gap-2">
                <CheckboxOpt name="Acrobacia (Des)"></CheckboxOpt>
                <CheckboxOpt name="Adestrar Animais (Sab)"></CheckboxOpt>
                <CheckboxOpt name="Arcanismo (Int)"></CheckboxOpt>
                <CheckboxOpt name="Atletismo (For)"></CheckboxOpt>
                <CheckboxOpt name="Atuação (Car)"></CheckboxOpt>
                <CheckboxOpt name="Enganação (Car)"></CheckboxOpt>
                <CheckboxOpt name="Furtividade (Des)"></CheckboxOpt>
                <CheckboxOpt name="História (Int)"></CheckboxOpt>
                <CheckboxOpt name="Intimidação (Car)"></CheckboxOpt>
                <CheckboxOpt name="Intuição (Sab)"></CheckboxOpt>
                <CheckboxOpt name="Investigação (Int)"></CheckboxOpt>
                <CheckboxOpt name="Medicina (Sab)"></CheckboxOpt>
                <CheckboxOpt name="Natureza (Int)"></CheckboxOpt>
                <CheckboxOpt name="Percepção (Sab)"></CheckboxOpt>
                <CheckboxOpt name="Persuasão (Car)"></CheckboxOpt>
                <CheckboxOpt name="Prestidigitação (Des)"></CheckboxOpt>
                <CheckboxOpt name="Religião (Int)"></CheckboxOpt>
                <CheckboxOpt name="Sobrevivência (Sab)"></CheckboxOpt>
            </div>
        </CustomSection>
    )
}

