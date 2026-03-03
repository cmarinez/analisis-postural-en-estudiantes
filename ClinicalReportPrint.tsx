import React from "react";
import { FullClinicalDossier, PostureAnalysisResult } from "@/services/analyzePosture";

interface Props {
    dossier: FullClinicalDossier;
    aiResult: PostureAnalysisResult | null;
    imageCaptured: string | null;
}

export function ClinicalReportPrint({ dossier, aiResult, imageCaptured }: Props) {
    const currentDate = new Date().toLocaleDateString("es-ES", {
        year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit"
    });

    return (
        <div className="hidden print:block bg-white text-black w-full min-h-screen font-sans p-8">

            {/* Membrete Oficial */}
            <div className="border-b-2 border-slate-900 pb-4 mb-6 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold uppercase tracking-widest text-slate-900">IICEFS Ortopedia</h1>
                    <p className="text-sm font-semibold text-slate-600">Laboratorio de Biomecánica y Evaluación Postural</p>
                </div>
                <div className="text-right text-xs text-slate-500">
                    <p>Expediente Generado el:</p>
                    <p className="font-semibold">{currentDate}</p>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-8">
                {/* Datos del Paciente */}
                <div className="col-span-2 space-y-4">
                    <div className="p-4 rounded-lg outline outline-1 outline-slate-300">
                        <h2 className="text-lg font-bold border-b border-slate-200 pb-2 mb-3">Ficha de Identificación</h2>
                        <div className="grid grid-cols-2 gap-y-2 text-sm">
                            <p><span className="font-bold">Nombre:</span> {dossier.demographics.fullName || 'No especificado'}</p>
                            <p><span className="font-bold">Edad:</span> {dossier.demographics.age} años</p>
                            <p><span className="font-bold">Sexo Clínico:</span> {dossier.demographics.gender === 'M' ? 'Masculino' : dossier.demographics.gender === 'F' ? 'Femenino' : '-'}</p>
                            <p><span className="font-bold">Ocupación / Hábito:</span> {dossier.demographics.profession || '-'}</p>
                            <p><span className="font-bold">Caries Activas:</span> {dossier.demographics.dentalCaries ? 'Sí' : 'No'}</p>
                            <p><span className="font-bold">Oclusión Dental:</span> {dossier.demographics.occlusionStatus || '-'}</p>
                        </div>
                    </div>

                    {/* Resultados de Inferencia IA */}
                    <div className="p-4 rounded-lg outline outline-1 outline-slate-300 bg-slate-50">
                        <h2 className="text-md font-bold text-blue-900 border-b border-blue-200 pb-2 mb-3">Dictamen Multimodal IA (Geometría Analítica)</h2>
                        {aiResult ? (
                            <div className="space-y-2 text-sm">
                                <p><span className="font-bold">Clasificación Diagnóstica:</span> <span className="uppercase text-blue-800 font-bold tracking-tight">{aiResult.diagnosis}</span></p>
                                <p><span className="font-bold">Métrica Diferencial {dossier.activePlane === "sagittal" ? "(Δx Lóbulo-Acromion)" : "(Limitación de Grados)"}:</span> {aiResult.horizontalDeviation}px</p>
                                <p className="mt-2 text-slate-700 leading-relaxed italic border-l-2 border-blue-400 pl-3">"{aiResult.report}"</p>
                                <p className="mt-3 font-semibold text-emerald-800"><span className="text-black font-bold">Conducta Interventiva:</span> {aiResult.recommendation}</p>
                            </div>
                        ) : (
                            <p className="text-sm text-red-600">Análisis IA no procesado para este expediente.</p>
                        )}
                    </div>
                </div>

                {/* Fotometría */}
                <div className="col-span-1 flex flex-col items-center justify-start">
                    <div className="w-full aspect-[3/4] outline outline-1 outline-slate-400 p-1 bg-slate-50 relative">
                        {imageCaptured ? (
                            <img src={imageCaptured} alt="Scaneo Clínico" className="w-full h-full object-cover grayscale" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs text-center p-4">Sin Fotometría Adjunta</div>
                        )}
                        <div className="absolute bottom-2 left-2 right-2 bg-white/90 px-2 py-1 text-[10px] font-bold text-center border border-slate-300">
                            Evidencia ({dossier.activePlane === 'sagittal' ? 'Plano Sagital' : 'Plano Frontal'})
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabla de Pívots Articulares (Acordeones manuales aplanados para Print) */}
            <h2 className="text-lg font-bold border-b-2 border-slate-900 pb-1 mb-4">Inspección Estática Avanzada (Top-Down)</h2>

            <table className="w-full text-xs text-left border-collapse border border-slate-300">
                <thead className="bg-slate-100 uppercase tracking-wider">
                    <tr>
                        <th className="border border-slate-300 p-2 w-[25%] font-bold">Complejo Articular</th>
                        <th className="border border-slate-300 p-2 w-[37.5%] font-bold">Hallazgo Biomécanico (1)</th>
                        <th className="border border-slate-300 p-2 w-[37.5%] font-bold">Hallazgo Biomécanico (2)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border border-slate-300 p-2 bg-slate-50 font-bold">Cabeza y Cervicales</td>
                        <td className="border border-slate-300 p-2"><span className="font-semibold text-slate-600">Pívot C4/C5:</span> {dossier.assessment.pivotC4C5}</td>
                        <td className="border border-slate-300 p-2">
                            <div><span className="font-semibold text-slate-600">Desvío Sagital:</span> {dossier.assessment.sagittalPlane}</div>
                            <div className="mt-1"><span className="font-semibold text-slate-600">ROM Lateroflexión:</span> {dossier.assessment.lateroflexionAmplitude}°</div>
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-slate-300 p-2 bg-slate-50 font-bold">Cintura Escapular</td>
                        <td className="border border-slate-300 p-2">
                            <div><span className="font-semibold text-slate-600">Eje Frontal:</span> {dossier.assessment.shoulderTilt}</div>
                            <div className="mt-1"><span className="font-semibold text-slate-600">Posición:</span> {dossier.assessment.shoulderPosition}</div>
                        </td>
                        <td className="border border-slate-300 p-2">
                            <div><span className="font-semibold text-slate-600">Escápulas:</span> {dossier.assessment.scapulaRotation}</div>
                            <div className="mt-1"><span className="font-semibold text-slate-600 text-red-600">Aleteo (Winging):</span> {dossier.assessment.wingedScapula ? 'Positivo (Serrato débil)' : 'Negativo'}</div>
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-slate-300 p-2 bg-slate-50 font-bold">Raquis / Tronco</td>
                        <td className="border border-slate-300 p-2">
                            <div><span className="font-semibold text-slate-600">Pívot Dorsal (D8):</span> {dossier.assessment.pivotD8}</div>
                            <div className="mt-1"><span className="font-semibold text-slate-600">Pívot Lumbar (L3):</span> {dossier.assessment.pivotL3}</div>
                        </td>
                        <td className="border border-slate-300 p-2">
                            <div><span className="font-semibold text-slate-600">Asimetrías 3D:</span> {dossier.assessment.scoliosis ? '[Escoliosis]' : ''} {dossier.assessment.rectifiedSpine ? '[Rec. Total]' : ''} {dossier.assessment.kypholordotic ? '[Cifo-Lordósico]' : ''} {!dossier.assessment.scoliosis && !dossier.assessment.rectifiedSpine && !dossier.assessment.kypholordotic && 'Fisiológicamente alineado'}</div>
                            {dossier.assessment.adamsForwardBendTest && <div className="mt-1 text-red-700 italic">Gibosidad: {dossier.assessment.adamsForwardBendTest}</div>}
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-slate-300 p-2 bg-slate-50 font-bold">Pelvis</td>
                        <td className="border border-slate-300 p-2"><span className="font-semibold text-slate-600">EIAS/EIPS (Plano Sagital):</span> {dossier.assessment.sagittalPelvis}</td>
                        <td className="border border-slate-300 p-2"><span className="font-semibold text-slate-600">Eje Frontal/Inclinación:</span> {dossier.assessment.frontalPelvis}</td>
                    </tr>
                    <tr>
                        <td className="border border-slate-300 p-2 bg-slate-50 font-bold">Rodillas y Pies</td>
                        <td className="border border-slate-300 p-2">
                            <div><span className="font-semibold text-slate-600">Tipo Genu:</span> {dossier.assessment.genuType}</div>
                            <div className="mt-1"><span className="font-semibold text-slate-600">Rótulas:</span> {dossier.assessment.patellaType}</div>
                        </td>
                        <td className="border border-slate-300 p-2">
                            <div><span className="font-semibold text-slate-600">Eje Aquiliano:</span> {dossier.assessment.achillesAxis}</div>
                            <div className="mt-1"><span className="font-semibold text-slate-600">Estructura Podal:</span> {dossier.assessment.footTypology} {dossier.assessment.clawToes ? '(C/Dedos Garra)' : ''}</div>
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* Síntomas de Autopercepción */}
            <div className="mt-6 border-t border-slate-300 pt-4 text-xs text-slate-600">
                <p className="font-bold text-slate-800 mb-1">Notas del Reporte de Autopercepción del Paciente:</p>
                <ul className="list-disc list-inside">
                    <li>{dossier.symptoms.occipitalDiscomfort ? 'SÍ reporta incondidad al apoyar cabeza (occipital).' : 'Paciente NO reporta incomodidad occipital.'}</li>
                    <li>Inclinación predominante de plataforma de la marcha: {dossier.symptoms.sagittalAxisWeight} y de borde {dossier.symptoms.frontalAxisWeight}.</li>
                </ul>
            </div>

        </div>
    );
}
