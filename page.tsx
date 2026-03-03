"use client";

import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { analyzePosture, EvaluationPlane, PostureAnalysisResult, FullClinicalDossier } from "@/services/analyzePosture";

// Módulos UI
import { DemographicsForm, DemographicsData } from "@/components/forms/DemographicsForm";
import { SymptomPerceptionForm, SymptomPerceptionData } from "@/components/forms/SymptomPerceptionForm";
import { ClinicalAssessmentForm, ClinicalAssessmentData } from "@/components/forms/ClinicalAssessmentForm";

// Módulo de Reportes PDF
import { ClinicalReportPrint } from "@/components/ClinicalReportPrint";

export default function CapturaPage() {
    // --- ESTADOS DEL WIZARD ---
    const [step, setStep] = useState<number>(1);

    // --- ESTADOS DE DATOS CLÍNICOS ---
    const [demographics, setDemographics] = useState<DemographicsData>({
        fullName: "", age: "", gender: "", profession: "", dentalCaries: false, occlusionStatus: ""
    });

    const [symptoms, setSymptoms] = useState<SymptomPerceptionData>({
        occipitalDiscomfort: false, reportsChinToSternum: false, plantarSymmetry: true, sagittalAxisWeight: "Neutro", frontalAxisWeight: "Neutro"
    });

    const [assessment, setAssessment] = useState<ClinicalAssessmentData>({
        sagittalPlane: "Neutro", frontalTilt: false, rotationLook: "Normal", pivotC4C5: "Normal",
        shoulderTilt: "Normal", shoulderPosition: "Alineados", musculature: "Normal", scapulaRotation: "Neutra", wingedScapula: false,
        pivotD8: "Normal", pivotL3: "Normal", scoliosis: false, rectifiedSpine: false, kypholordotic: false, adamsForwardBendTest: "",
        sagittalPelvis: "Neutra", frontalPelvis: "Neutra", horizontalRotation: "Neutra",
        genuType: "Normal", patellaType: "Normalidad", qAngleRight: "Normal", qAngleLeft: "Normal", torsionalMorphtype: false,
        achillesAxis: "Neutro", rearfootAngle: "", forefootAxis: "Neutro", footTypology: "Egipcio", clawToes: false,
        handToFloorDistance: "", lateroflexionAmplitude: 45
    });

    // --- ESTADOS DE CÁMARA (Módulo 3) ---
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [streamActive, setStreamActive] = useState(false);
    const [countdown, setCountdown] = useState<number | null>(null);
    const [imageCaptured, setImageCaptured] = useState<string | null>(null);
    const [activePlane, setActivePlane] = useState<EvaluationPlane>("sagittal");

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<PostureAnalysisResult | null>(null);

    // --- CONTROLADORES DE CÁMARA ---
    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                setStreamActive(true);
            }
        } catch (err) { alert("Error accediendo a la cámara. Revisa permisos."); }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
            tracks.forEach(t => t.stop());
            setStreamActive(false);
        }
    };

    const capturePhoto = () => {
        let counter = 3;
        setCountdown(counter);
        const interval = setInterval(() => {
            counter -= 1;
            setCountdown(counter);
            if (counter === 0) {
                clearInterval(interval);
                executeSnapshot();
            }
        }, 1000);
    };

    const executeSnapshot = async () => {
        if (videoRef.current && canvasRef.current) {
            const canvas = canvasRef.current;
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            const ctx = canvas.getContext("2d");
            if (ctx) {
                ctx.drawImage(videoRef.current, 0, 0);
                setImageCaptured(canvas.toDataURL("image/jpeg"));
                setTimeout(() => setCountdown(null), 500);
            }
        }
    };

    // --- LLAMADA A INFERENCIA IA ---
    const processClinicalDiagnosis = async () => {
        if (!imageCaptured) return alert("Debes capturar la fotometría primero.");

        setIsAnalyzing(true);
        setStep(4); // Mover al Evaluador

        try {
            const dossier: FullClinicalDossier = {
                activePlane, demographics, symptoms, assessment
            }
            const aiFindings = await analyzePosture(imageCaptured, dossier);
            setResult(aiFindings);

            // Auto-rellenar valores críticos en el Acordeón (Módulo 4) según lo detectado por IA
            if (aiFindings.diagnosis.includes("Hiperlordosis Cervical")) {
                setAssessment((prev: ClinicalAssessmentData) => ({ ...prev, pivotC4C5: "Hiperlordosis", sagittalPlane: "Adelantado" }));
            } else if (aiFindings.diagnosis.includes("Rectificaci")) {
                setAssessment((prev: ClinicalAssessmentData) => ({ ...prev, pivotC4C5: "Rectificado", sagittalPlane: "Neutro" }));
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsAnalyzing(false);
        }
    }

    useEffect(() => { stopCamera(); }, []);

    // --- RENDERIZADO DEL WIZARD ---
    return (
        <>
            {/* COMPONENTE DE EXPORTACIÓN MÉDICA A4 (Solo visible al imprimir) */}
            {step === 4 && (
                <ClinicalReportPrint
                    dossier={{ activePlane, demographics, symptoms, assessment }}
                    aiResult={result}
                    imageCaptured={imageCaptured}
                />
            )}

            <div className="min-h-screen bg-slate-900 text-white py-12 px-4 relative overflow-hidden print:hidden">
                <div className="w-full max-w-5xl mx-auto space-y-8 relative z-10">

                    {/* Cabecera Clínica */}
                    <div className="text-center space-y-2 mb-10">
                        <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                            Expediente Biomecánico Inteligente
                        </h1>
                        <p className="text-slate-400">Modelo Integrado (IICEFS / Santos)</p>

                        {/* Tiến de Pasos (Stepper) */}
                        <div className="flex justify-center items-center gap-2 mt-6">
                            {[1, 2, 3, 4].map(num => (
                                <React.Fragment key={num}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= num ? 'bg-blue-600' : 'bg-slate-700 text-slate-500'}`}>
                                        {num}
                                    </div>
                                    {num < 4 && <div className={`w-12 h-1 ${step > num ? 'bg-blue-600' : 'bg-slate-700'}`} />}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    {/* --- PASO 1: DEMOGRAFÍA --- */}
                    {step === 1 && (
                        <div className="space-y-6">
                            <DemographicsForm data={demographics} onChange={setDemographics} />
                            <div className="flex justify-end">
                                <Button onClick={() => setStep(2)} className="bg-blue-600 px-8 py-6 text-lg hover:scale-105 transition-all">Siguiente: Autopercepción</Button>
                            </div>
                        </div>
                    )}

                    {/* --- PASO 2: SÍNTOMAS --- */}
                    {step === 2 && (
                        <div className="space-y-6">
                            <SymptomPerceptionForm data={symptoms} onChange={setSymptoms} />
                            <div className="flex justify-between">
                                <Button variant="outline" onClick={() => setStep(1)} className="px-8 py-6 text-lg bg-slate-800 text-white border-slate-600">Atrás</Button>
                                <Button onClick={() => setStep(3)} className="bg-blue-600 px-8 py-6 text-lg hover:scale-105 transition-all">Siguiente: Foto Clínica</Button>
                            </div>
                        </div>
                    )}

                    {/* --- PASO 3: CÁMARA (Módulo 3) --- */}
                    {step === 3 && (
                        <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
                            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 text-center shadow-xl space-y-6">
                                <h3 className="text-xl font-bold text-white">Módulo 3: Captura de Fotometría</h3>
                                <p className="text-sm text-slate-400">Párate frente a la cámara. Pies con talones juntos separados a 30°.</p>

                                <div className="flex justify-center bg-slate-900 p-1 rounded-full max-w-sm mx-auto border border-slate-700">
                                    <button onClick={() => setActivePlane("sagittal")} className={`flex-1 py-2 text-sm rounded-full ${activePlane === 'sagittal' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>Perfil Sagital</button>
                                    <button onClick={() => setActivePlane("frontal")} className={`flex-1 py-2 text-sm rounded-full ${activePlane === 'frontal' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}>Vista Frontal</button>
                                </div>

                                <div className="relative w-full max-w-2xl mx-auto aspect-video bg-black rounded-xl overflow-hidden border border-slate-600">
                                    <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover ${imageCaptured ? 'hidden' : 'block'}`} />
                                    <canvas ref={canvasRef} className="hidden" />

                                    {imageCaptured && <img src={imageCaptured} className="w-full h-full object-cover" alt="Fotometría" />}

                                    {streamActive && !imageCaptured && (
                                        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-40">
                                            <div className="w-[1px] h-full bg-red-500 shadow-[0_0_10px_red]"></div>
                                        </div>
                                    )}
                                    {countdown !== null && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-20">
                                            <span className="text-9xl font-black text-white">{countdown}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-center gap-4">
                                    {!streamActive && !imageCaptured && <Button onClick={startCamera} className="bg-slate-600">Encender Cámara</Button>}
                                    {streamActive && !imageCaptured && <Button onClick={capturePhoto} className="bg-emerald-600 text-lg px-8 py-6 rounded-full hover:scale-105 transition-all">Capturar en 3s</Button>}
                                    {imageCaptured && <Button variant="outline" onClick={() => setImageCaptured(null)} className="text-slate-900">Repetir Escaneo</Button>}
                                </div>
                            </div>

                            <div className="flex justify-between">
                                <Button variant="outline" onClick={() => setStep(2)} className="px-8 py-6 text-lg bg-slate-800 text-white border-slate-600">Atrás</Button>
                                <Button
                                    onClick={processClinicalDiagnosis}
                                    disabled={!imageCaptured}
                                    className="bg-gradient-to-r from-blue-600 to-emerald-600 px-8 py-6 text-lg hover:scale-105 transition-all"
                                >
                                    Procesar Análisis IA
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* --- PASO 4: EVALUACIÓN PROFESIONAL --- */}
                    {step === 4 && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in zoom-in-95 duration-700">
                            {/* Panel de IA */}
                            <div className="col-span-1 lg:col-span-4 space-y-6">
                                <div className="bg-slate-800 p-4 rounded-xl border border-blue-800 shadow-xl relative overflow-hidden">
                                    {isAnalyzing && <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-emerald-500 animate-pulse" />}
                                    <h3 className="font-bold text-slate-300 mb-4 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div> Diagnóstico Multimodal</h3>

                                    {imageCaptured && (
                                        <img src={imageCaptured} className="w-full rounded-lg mb-4 opacity-70 grayscale border border-slate-600" />
                                    )}

                                    {isAnalyzing ? (
                                        <p className="text-sm text-blue-400">Analizando cadenas lesionales, demografía y vista de cámara...</p>
                                    ) : result ? (
                                        <div className="space-y-4">
                                            <h4 className="text-lg font-bold text-emerald-400">{result.diagnosis}</h4>
                                            <p className="text-sm text-slate-300 bg-slate-900 p-3 rounded">{result.report}</p>
                                            <p className="text-sm text-blue-300 pt-2 border-t border-slate-700/50">Rec: {result.recommendation}</p>
                                        </div>
                                    ) : null}
                                </div>
                                <Button variant="outline" onClick={() => setStep(3)} className="w-full bg-slate-800 text-white border-slate-600">Volver a Captura</Button>
                            </div>

                            {/* Ficha IICEFS */}
                            <div className="col-span-1 lg:col-span-8">
                                <ClinicalAssessmentForm data={assessment} onChange={setAssessment} />

                                <div className="mt-8 flex justify-end">
                                    <Button
                                        onClick={() => window.print()}
                                        className="bg-blue-600 px-10 py-6 text-xl shadow-[0_0_30px_rgba(37,99,235,0.4)]"
                                    >
                                        Generar Reporte Final PDF
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
