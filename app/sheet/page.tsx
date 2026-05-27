import Attributes from "./Attributes"
import Health from "./Health"
import Proficiencies from "./Proficiency"
import Safeguards from "./Safeguards"
import SheetHead from "./SheetHead"

export default function Sheet() {
    return (
        <div className="flex flex-col items-center gap-3">

            <SheetHead />
            <Health />
            <Attributes />
            <Safeguards />
            <Proficiencies />
            
        </div>
    )
}