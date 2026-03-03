import React from "react";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

export interface SymptomPerceptionData {
    occipitalDiscomfort: boolean;
    reportsChinToSternum: boolean;
    plantarSymmetry: boolean;
    sagittalAxisWeight: string; // Antepié | Retropié
    frontalAxisWeight: string;  // Externo | Interno
}

interface Props {
    data: SymptomPerceptionData;
    onChange: (data: SymptomPerceptionData) => void;
}

export function SymptomPerceptionForm({ data, onChange }: Props) {

    const updateField = (field: keyof SymptomPerceptionData, value: any) => {
        onChange({ ...data, [field]: value });
    };

    return (
        <div className="space-y-6 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">

            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 shadow-xl space-y-8">
                <div>
                    <h3 className="text-xl font-bold text-white mb-2">Módulo 2: Autopercepción y Síntomas</h3>
                    <p className="text-sm text-slate-400">
                        Cuestionario de propiocepción. Un reporte preciso ayuda a la IA a diagnosticar desajustes sagitales invisibles u ocultos en compensaciones musculares.
                    </p>
                </div>

                {/* Sección Cervical */}
                <div className="bg-slate-900 overflow-hidden rounded-xl border border-slate-700">
                    <div className="bg-blue-900/40 p-3 border-b border-slate-700">
                        <h4 className="font-semibold text-blue-300">Autopercepción Cervical (Desvío Superior)</h4>
                    </div>
                    <div className="p-5 space-y-6">

                        <label className="flex items-start gap-4 cursor-pointer group p-3 rounded-lg hover:bg-slate-800 transition-colors">
                            <div className="mt-1">
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
                                    checked={data.occipitalDiscomfort}
                                    onChange={(e) => updateField("occipitalDiscomfort", e.target.checked)}
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-medium text-slate-200 group-hover:text-blue-400 transition-colors">Incomodidad Occipital (Hiperlordosis)</span>
                                <span className="text-xs text-slate-500 mt-1 leading-relaxed">¿Siente dificultad o incomodidad severa para apoyar la parte trasera de la cabeza plana al acostarse boca arriba sin almohada?</span>
                            </div>
                        </label>

                        <label className="flex items-start gap-4 cursor-pointer group p-3 rounded-lg hover:bg-slate-800 transition-colors">
                            <div className="mt-1">
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
                                    checked={data.reportsChinToSternum}
                                    onChange={(e) => updateField("reportsChinToSternum", e.target.checked)}
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-medium text-slate-200 group-hover:text-blue-400 transition-colors">Mentón Retraído (Rectificación)</span>
                                <span className="text-xs text-slate-500 mt-1 leading-relaxed">¿Siente que su mentón 'entra' o se pega excesivamente hacia la base del cuello al relajar la cabeza en el ordenador?</span>
                            </div>
                        </label>

                    </div>
                </div>

                {/* Sección Podal */}
                <div className="bg-slate-900 overflow-hidden rounded-xl border border-slate-700">
                    <div className="bg-emerald-900/40 p-3 border-b border-slate-700">
                        <h4 className="font-semibold text-emerald-300">Autopercepción Plantar (Plataforma Inferior)</h4>
                    </div>
                    <div className="p-5 space-y-6">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <Label className="text-slate-300">Simetría Bilateral de Apoyo</Label>
                                <Select
                                    className="bg-slate-800 border-slate-600 focus:ring-emerald-500"
                                    value={data.plantarSymmetry ? "true" : "false"}
                                    onChange={(e) => updateField("plantarSymmetry", e.target.value === "true")}
                                >
                                    <option value="true">Sí, reparto el peso equilibradamente</option>
                                    <option value="false">No, tiendo a recargarme más en una pierna</option>
                                </Select>
                            </div>

                            <div className="space-y-3">
                                <Label className="text-slate-300">Centro de Gravedad Sagital</Label>
                                <Select
                                    className="bg-slate-800 border-slate-600 focus:ring-emerald-500"
                                    value={data.sagittalAxisWeight}
                                    onChange={(e) => updateField("sagittalAxisWeight", e.target.value)}
                                >
                                    <option value="" disabled>Posición de tensión anteroposterior...</option>
                                    <option value="Neutro">Equilibrado entre pie y talón (Neutro)</option>
                                    <option value="Antepié">Cargo más peso en la Punta de los pies</option>
                                    <option value="Retropié">Cargo más peso fuertemente en los Talones</option>
                                </Select>
                            </div>

                            <div className="space-y-3 md:col-span-2 max-w-md mx-auto w-full">
                                <Label className="text-slate-300 text-center block">Descarga Frontal Transversal</Label>
                                <div className="flex p-1 bg-slate-800 rounded-lg border border-slate-700 mt-2">
                                    <button
                                        type="button"
                                        className={`flex-1 py-2 text-sm rounded-md transition-all ${data.frontalAxisWeight === 'Interno' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                                        onClick={() => updateField("frontalAxisWeight", "Interno")}
                                    >
                                        Borde Interno (Valgo)
                                    </button>
                                    <button
                                        type="button"
                                        className={`flex-1 py-2 text-sm rounded-md transition-all ${data.frontalAxisWeight === 'Neutro' ? 'bg-slate-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                                        onClick={() => updateField("frontalAxisWeight", "Neutro")}
                                    >
                                        Planta Completa
                                    </button>
                                    <button
                                        type="button"
                                        className={`flex-1 py-2 text-sm rounded-md transition-all ${data.frontalAxisWeight === 'Externo' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                                        onClick={() => updateField("frontalAxisWeight", "Externo")}
                                    >
                                        Borde Externo (Varo)
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}
