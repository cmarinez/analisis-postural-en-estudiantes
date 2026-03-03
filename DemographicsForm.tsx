import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export interface DemographicsData {
    fullName: string;
    age: number | "";
    gender: string;
    profession: string;
    dentalCaries: boolean;
    occlusionStatus: string;
}

interface Props {
    data: DemographicsData;
    onChange: (data: DemographicsData) => void;
}

export function DemographicsForm({ data, onChange }: Props) {

    const updateField = (field: keyof DemographicsData, value: any) => {
        onChange({ ...data, [field]: value });
    };

    return (
        <div className="space-y-6 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">

            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 shadow-xl">
                <h3 className="text-xl font-bold text-white mb-4">Módulo 1: Perfil y Demografía</h3>
                <p className="text-sm text-slate-400 mb-6">
                    Los valores de normalidad anatómica, angulaciones articulares y tolerancia de asimetrías pélvicas varían según la edad y sexo del paciente.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="fullName" className="text-slate-300">Nombre Completo</Label>
                        <Input
                            id="fullName"
                            placeholder="Ej. María Sánchez"
                            className="bg-slate-900 border-slate-600 text-white"
                            value={data.fullName}
                            onChange={(e) => updateField("fullName", e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="age" className="text-slate-300">Edad (Años)</Label>
                        <Input
                            id="age"
                            type="number"
                            placeholder="Ej. 24"
                            className="bg-slate-900 border-slate-600 text-white"
                            value={data.age}
                            onChange={(e) => updateField("age", e.target.value ? parseInt(e.target.value) : "")}
                        />
                        <p className="text-xs text-slate-500">Crucial para ángulos fémoro-tibiales (ej. genotipo varo fisiológico infantil vs genotipo estable adulto).</p>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="gender" className="text-slate-300">Sexo Clínico</Label>
                        <Select
                            id="gender"
                            className="bg-slate-900 border-slate-600 text-slate-200"
                            value={data.gender}
                            onChange={(e) => updateField("gender", e.target.value)}
                        >
                            <option value="" disabled>Seleccionar...</option>
                            <option value="F">Femenino (Tolera +1cm anteversión pélvica)</option>
                            <option value="M">Masculino (Tolera +1cm retroversión pélvica)</option>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="profession" className="text-slate-300">Ocupación / Hábito</Label>
                        <Select
                            id="profession"
                            className="bg-slate-900 border-slate-600 text-slate-200"
                            value={data.profession}
                            onChange={(e) => updateField("profession", e.target.value)}
                        >
                            <option value="" disabled>Seleccionar principal riesgo...</option>
                            <option value="Estudiante">Estudiante / Sedentarismo de escritorio</option>
                            <option value="Masajista">Masajista / Terapeuta / Dentista (Asimetría Frontal)</option>
                            <option value="Cargas">Transporte de Carga Asimétrica</option>
                            <option value="Deportista">Deportista de Alto Rendimiento</option>
                            <option value="Otro">Otro (Bajo estrés biomecánico específico)</option>
                        </Select>
                    </div>
                </div>

                <div className="mt-8 border-t border-slate-700 pt-6">
                    <h4 className="font-semibold text-slate-300 mb-4">Evaluación de Captores Posturales (Odonto-Estomatognático)</h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        <label className="flex items-center gap-3 cursor-pointer p-4 bg-slate-900 rounded-lg border border-slate-700 hover:border-slate-500 transition-colors">
                            <Checkbox
                                checked={data.dentalCaries}
                                onChange={(e) => updateField("dentalCaries", e.currentTarget.checked)}
                                className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                            />
                            <div>
                                <span className="text-sm font-medium text-slate-200">Presencia de Caries Activas</span>
                                <p className="text-xs text-slate-500">El dolor dental focal altera la masticación asimétricamente, traccionando las cadenas miofasciales del cuello.</p>
                            </div>
                        </label>

                        <div className="space-y-2">
                            <Label htmlFor="occlusion" className="text-slate-300">Normoclusión Dental</Label>
                            <Select
                                id="occlusion"
                                className="bg-slate-900 border-slate-600 text-slate-200"
                                value={data.occlusionStatus}
                                onChange={(e) => updateField("occlusionStatus", e.target.value)}
                            >
                                <option value="" disabled>Seleccionar contacto dental...</option>
                                <option value="Normal">Buena (Normoclusión pura)</option>
                                <option value="Clase_2">Mala: Maxilar adelantado (Clase II)</option>
                                <option value="Clase_3">Mala: Mandíbula adelantada o prognatismo (Clase III)</option>
                                <option value="Mordida_Cruzada">Mala: Asimetría transversal (Mordida Cruzada)</option>
                            </Select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
