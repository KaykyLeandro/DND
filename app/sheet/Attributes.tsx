import Attribute from "@/components/attribute"
import CustomSection from "@/components/section"

export default function Attributes() {
    return (
        <CustomSection title="Atributos">
            <div className="flex flex-row items-center justify-center gap-3 flex-wrap p-5">
                <Attribute />
                <Attribute />
                <Attribute />
                <Attribute />
                <Attribute />
                <Attribute />
            </div>
        </CustomSection>
    )
}