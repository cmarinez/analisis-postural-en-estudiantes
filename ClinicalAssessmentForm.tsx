import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionItem } from "@/components/ui/accordion";

export interface ClinicalAssessmentData {
    // Cabeza
    sagittalPlane: string;
    frontalTilt: boolean;
    rotationLook: string;
    pivotC4C5: string;
    // Hombros
    shoulderTilt: string;
    shoulderPosition: string;
    musculature: string;
    scapulaRotation: string;
    wingedScapula: boolean;
    // Tronco
    pivotD8: string;
    pivotL3: string;
    scoliosis: boolean;
    rectifiedSpine: boolean;
    kypholordotic: boolean;
    adamsForwardBendTest: string; // Gibosidad
    // Pelvis
    sagittalPelvis: string; // Anteversion, Retroversion
    frontalPelvis: string;  // Dcha, Izda, Neutra
    horizontalRotation: string;
    // Rodillas
    genuType: string; // Varo, Valgo...
    patellaType: string;
    qAngleRight: string;
    qAngleLeft: string;
    torsionalMorphtype: boolean;
    // Pies
    achillesAxis: string; // Supinador, Pronador
    rearfootAngle: number | "";
    forefootAxis: string;
    footTypology: string; // Egipcio...
    clawToes: boolean;
    // Flexibilidad (ROMs Módulo 5)
    handToFloorDistance: number | "";
    lateroflexionAmplitude: number | "";
}

interface Props {
    data: ClinicalAssessmentData;
    onChange: (data: ClinicalAssessmentData) => void;
}

export function ClinicalAssessmentForm({ data, onChange }: Props) {
    const [openAccordions, setOpenAccordions] = useState<string>("cervical");

    const handleToggle = (val: string) => {
        setOpenAccordions(val);
    }

    const updateField = (field: keyof ClinicalAssessmentData, value: any) => {
        onChange({ ...data, [field]: value });
    };

    return (
        <div className="space-y-6 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">

            <div className="bg-slate-800/80 p-6 rounded-2xl border border-blue-900 shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <span className="bg-blue-600 text-white p-1 px-3 rounded text-sm tracking-widest font-mono">IA+MÉDICO</span>
                    Ficha Ortopédica IICEFS
                </h3>
                <p className="text-sm text-slate-400 mb-6">
                    Los campos han sido pre-generados por el Algoritmo de Visión según la captura realizada. Por favor, <strong>verifique o edite</strong> la evaluación segmentaria manual.
                </p>

                <Accordion className="w-full">

                    {/* --- CABEZA Y CERVICALES --- */}
                    <AccordionItem value="cervical" openValue={openAccordions} onToggle={handleToggle} title={<span className="font-semibold text-slate-200">1. Cabeza y Pívots Cervicales</span>}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                            <div className="space-y-2">
                                <Label>Plano Sagital Lóbulo-Acromion</Label>
                                <Select value={data.sagittalPlane} onChange={(e) => updateField("sagittalPlane", e.target.value)}>
                                    <option value="Adelantado">Traslación Anterior (Adelantado)</option>
                                    <option value="Neutro">Alineado en Plomada (Neutro)</option>
                                    <option value="Retrasado">Traslación Posterior (Retrasado)</option>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Pívot C4/C5 (Línea Submentoniana)</Label>
                                <Select value={data.pivotC4C5} onChange={(e) => updateField("pivotC4C5", e.target.value)}>
                                    <option value="Normal">Curva Fisiológica Neutra</option>
                                    <option value="Hiperlordosis">Aplastado (Hiperlordosis/Doble Mentón)</option>
                                    <option value="Rectificado">Mentón Caído (Rectificado)</option>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Rotación / Mirada</Label>
                                <Select value={data.rotationLook} onChange={(e) => updateField("rotationLook", e.target.value)}>
                                    <option value="Normal">Mirada al Frente (Neutra)</option>
                                    <option value="Inclinacion Derecha">Mirada Rotada Derecha</option>
                                    <option value="Inclinacion Izquierda">Mirada Rotada Izquierda</option>
                                </Select>
                            </div>
                            <div className="space-y-2 md:col-span-2 pt-2 border-t border-slate-700/50">
                                <Label className="text-emerald-400 mb-2 block">ROM y Flexibilidad (Módulo 5)</Label>
                                <div className="flex items-center gap-4">
                                    <Input
                                        type="number" className="w-24 bg-slate-900 border-slate-600" placeholder="Ej. 30"
                                        value={data.lateroflexionAmplitude} onChange={(e) => updateField("lateroflexionAmplitude", e.target.value ? parseFloat(e.target.value) : "")}
                                    />
                                    <span className="text-sm text-slate-300">Grados de lateroflexión cervical libre (Normal {'>'} 30°)</span>
                                </div>
                            </div>
                        </div>
                    </AccordionItem>

                    {/* --- HOMBROS --- */}
                    <AccordionItem value="hombros" openValue={openAccordions} onToggle={handleToggle} title={<span className="font-semibold text-slate-200">2. Hombros y Escápulas</span>}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                            <div className="space-y-2">
                                <Label>Inclinación Frontal de Hombros</Label>
                                <Select value={data.shoulderTilt} onChange={(e) => updateField("shoulderTilt", e.target.value)}>
                                    <option value="Normal">Simétricos a 0°</option>
                                    <option value="Elevado Derecho">Elevación Derecha (Trapecio Dcho+)</option>
                                    <option value="Elevado Izquierdo">Elevación Izquierda (Trapecio Izdo+)</option>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Posición de Hombros (Sagital)</Label>
                                <Select value={data.shoulderPosition} onChange={(e) => updateField("shoulderPosition", e.target.value)}>
                                    <option value="Alineados">Neurotensión Balanceada</option>
                                    <option value="Antepulsion">Antepulsión (Enrollados adelante)</option>
                                    <option value="Retropulsion">Retropulsión (Forzados atrás)</option>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Báscula Escapular</Label>
                                <Select value={data.scapulaRotation} onChange={(e) => updateField("scapulaRotation", e.target.value)}>
                                    <option value="Neutra">Campanéo Neutro</option>
                                    <option value="Rotacion Medial">Rotación Medial Ascendente</option>
                                    <option value="Rotacion Lateral">Rotación Lateral Descendente</option>
                                </Select>
                            </div>

                            <label className="flex items-center gap-3 cursor-pointer p-4 bg-slate-900 rounded-lg border border-slate-700 mt-2">
                                <Checkbox checked={data.wingedScapula} onChange={(e) => updateField("wingedScapula", e.currentTarget.checked)} />
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium text-red-300">Escápulas Aladas (Winging)</span>
                                    <span className="text-xs text-slate-500">Despegamiento del borde interno - Déficit de Serrato Anterior.</span>
                                </div>
                            </label>
                        </div>
                    </AccordionItem>

                    {/* --- COLUMNA Y TRONCO --- */}
                    <AccordionItem value="columna" openValue={openAccordions} onToggle={handleToggle} title={<span className="font-semibold text-slate-200">3. Tronco, Raquis y Pívots (D8/L3)</span>}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                            <div className="space-y-2">
                                <Label>Pívot Dorsal (D8 - Vértice xifoides)</Label>
                                <Select value={data.pivotD8} onChange={(e) => updateField("pivotD8", e.target.value)}>
                                    <option value="Normal">Cifosis Fisiológica Moderada</option>
                                    <option value="Cifotico">Cifosis Acentuada (Encorvado/Flexión)</option>
                                    <option value="Lordotico">Espalda Plana (Inversión/Extensión)</option>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Pívot Lumbar (L3 - Cima crestas)</Label>
                                <Select value={data.pivotL3} onChange={(e) => updateField("pivotL3", e.target.value)}>
                                    <option value="Normal">Lordosis Fisiológica Neutra</option>
                                    <option value="Hiperlordosis">Hiperlordosis (Quiebre Posterior profundo)</option>
                                    <option value="Rectificado">Curva Lumbar Rectificada / Borrada</option>
                                </Select>
                            </div>

                            <div className="md:col-span-2 bg-slate-900 p-4 border border-slate-700 rounded-lg space-y-4">
                                <Label className="text-slate-300">Asimetrías Globales del Raquis</Label>
                                <div className="flex flex-col gap-3">
                                    <label className="flex items-center gap-2 cursor-pointer"><Checkbox checked={data.scoliosis} onChange={(e) => updateField("scoliosis", e.currentTarget.checked)} /> <span className="text-sm text-slate-100">Raquis Escoliótico (Curva lateral en S/C)</span></label>
                                    <label className="flex items-center gap-2 cursor-pointer"><Checkbox checked={data.rectifiedSpine} onChange={(e) => updateField("rectifiedSpine", e.currentTarget.checked)} /> <span className="text-sm text-slate-100">Raquis Rectificado Total (Espalda de militar)</span></label>
                                    <label className="flex items-center gap-2 cursor-pointer"><Checkbox checked={data.kypholordotic} onChange={(e) => updateField("kypholordotic", e.currentTarget.checked)} /> <span className="text-sm text-slate-100">Raquis Cifo-Lordótico Acentuado</span></label>
                                </div>

                                <div className="pt-2 border-t border-slate-800">
                                    <Label className="mb-2 block">Test de Adams (Flexión Anterior)</Label>
                                    <Input placeholder="Ej. Gibosidad costal derecha prominente" className="bg-slate-800 border-slate-600" value={data.adamsForwardBendTest} onChange={(e) => updateField("adamsForwardBendTest", e.target.value)} />
                                </div>
                            </div>

                            <div className="space-y-2 md:col-span-2 pt-2 border-t border-slate-700/50">
                                <Label className="text-emerald-400 mb-2 block">Extensibilidad Isquiosural (Módulo 5)</Label>
                                <div className="flex items-center gap-4">
                                    <Input
                                        type="number" className="w-24 bg-slate-900 border-slate-600" placeholder="Ej. 15"
                                        value={data.handToFloorDistance} onChange={(e) => updateField("handToFloorDistance", e.target.value ? parseFloat(e.target.value) : "")}
                                    />
                                    <span className="text-sm text-slate-300">Centímetros restantes Dedo-Suelo en flexión profunda.</span>
                                </div>
                            </div>
                        </div>
                    </AccordionItem>

                    {/* --- PELVIS --- */}
                    <AccordionItem value="pelvis" openValue={openAccordions} onToggle={handleToggle} title={<span className="font-semibold text-slate-200">4. Estabilidad Pélvica</span>}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                            <div className="space-y-2">
                                <Label>Relación Sagital (EIAS vs EIPS)</Label>
                                <Select className="border-blue-500/50" value={data.sagittalPelvis} onChange={(e) => updateField("sagittalPelvis", e.target.value)}>
                                    <option value="Neutra">Nivelada (EIAS y EIPS equilibradas)</option>
                                    <option value="Anteversion">Anteversión (Caderas rotadas adelante)</option>
                                    <option value="Retroversion">Retroversión (Caderas "metidas" adentro)</option>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Alineación Frontal EIAS (Crestas Ilíacas)</Label>
                                <Select value={data.frontalPelvis} onChange={(e) => updateField("frontalPelvis", e.target.value)}>
                                    <option value="Neutra">Espinas Ilíacas niveladas</option>
                                    <option value="Inclinacion Dcha">Inclinación (Descenso) Derecha</option>
                                    <option value="Inclinacion Izda">Inclinación (Descenso) Izquierda</option>
                                </Select>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>Rotación Horizontal</Label>
                                <Select value={data.horizontalRotation} onChange={(e) => updateField("horizontalRotation", e.target.value)}>
                                    <option value="Neutra">Ausencia de torsión pélvica</option>
                                    <option value="Derecha">Hemi-pelvis derecha adelantada respecto a la izquierda</option>
                                    <option value="Izquierda">Hemi-pelvis izquierda adelantada respecto a la derecha</option>
                                </Select>
                            </div>
                        </div>
                    </AccordionItem>

                    {/* --- RODILLAS Y PIES --- */}
                    <AccordionItem value="inferiores" openValue={openAccordions} onToggle={handleToggle} title={<span className="font-semibold text-slate-200">5. Rodillas y Apoyo Podal</span>}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">

                            <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg space-y-4">
                                <h4 className="text-sm font-semibold text-blue-300 uppercase">Rodillas (Genu)</h4>
                                <div className="space-y-2">
                                    <Label>Tipo de Genu (Frontal/Sagital)</Label>
                                    <Select value={data.genuType} onChange={(e) => updateField("genuType", e.target.value)}>
                                        <option value="Normal">Alineación Standard</option>
                                        <option value="Varo">Varo (Piernas en O - Arquero)</option>
                                        <option value="Valgo">Valgo (Rodillas en X - Chocan)</option>
                                        <option value="Recurvatum">Recurvatum (Hiperextensión Sagital profunda)</option>
                                        <option value="Flexo">Flexo (Falsa flexión constante)</option>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Desviación Rotuliana (Patella)</Label>
                                    <Select value={data.patellaType} onChange={(e) => updateField("patellaType", e.target.value)}>
                                        <option value="Normalidad">Centralizadas a Zenith</option>
                                        <option value="Convergentes">Convergentes (Bizcas hacia adentro)</option>
                                        <option value="Divergentes">Divergentes (Hacia afuera)</option>
                                    </Select>
                                </div>
                                <div className="flex gap-2">
                                    <div className="flex-1 space-y-1">
                                        <Label>Ángulo Q (Dcho)</Label>
                                        <Select value={data.qAngleRight} onChange={(e) => updateField("qAngleRight", e.target.value)}>
                                            <option value="Normal">~14-17°</option><option value="Aumentado">&gt; 20°</option><option value="Disminuido">&lt; 10°</option>
                                        </Select>
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <Label>Ángulo Q (Izdo)</Label>
                                        <Select value={data.qAngleLeft} onChange={(e) => updateField("qAngleLeft", e.target.value)}>
                                            <option value="Normal">~14-17°</option><option value="Aumentado">&gt; 20°</option><option value="Disminuido">&lt; 10°</option>
                                        </Select>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg space-y-4 text-emerald-100">
                                <h4 className="text-sm font-semibold uppercase text-emerald-300">Evaluación Podal</h4>
                                <div className="space-y-2">
                                    <Label>Eje Posterior (Retropié / Aquiles)</Label>
                                    <Select className="border-emerald-700 focus:ring-emerald-500" value={data.achillesAxis} onChange={(e) => updateField("achillesAxis", e.target.value)}>
                                        <option value="Neutro">Alineación Recta y Paralela</option>
                                        <option value="Pronador">Pronador (Aquiles en Valgo - Arco caído)</option>
                                        <option value="Supinador">Supinador (Aquiles en Varo - Arco elevado)</option>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Tipología Estructural del Pie</Label>
                                    <Select className="border-emerald-700 focus:ring-emerald-500" value={data.footTypology} onChange={(e) => updateField("footTypology", e.target.value)}>
                                        <option value="Egipcio">Egipcio (Dedo 1 es el más largo)</option>
                                        <option value="Griego">Griego (Dedo 2 es el más largo)</option>
                                        <option value="Cuadrado">Romano/Cuadrado (Dedos parejos en longitud)</option>
                                    </Select>
                                </div>
                                <div className="space-y-1 mt-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <Checkbox checked={data.clawToes} onChange={(e) => updateField("clawToes", e.currentTarget.checked)} className="data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600" />
                                        <span className="text-sm font-medium">Deformidad en Dedos de Garra / Martillo</span>
                                    </label>
                                </div>
                            </div>

                        </div>
                    </AccordionItem>

                </Accordion>
            </div>
        </div>
    );
}
