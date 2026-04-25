import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2, Upload, FileText, X } from 'lucide-react';
import Button from './components/Button';

const TRANSCRIPT = `Stephen Giang 0:01

Alright, the recording is on. Today is April 18, 2026. Hey John, thanks for coming in. How was the drive over here? The 5 South looked like an absolute parking lot this morning.

John Doe 0:15

Oh, it was brutal. Took me an hour just to get through Del Mar. I needed a massive coffee before walking in here. But honestly, knowing I have a vacation coming up is the only thing keeping me sane. I'm going to Japan in exactly 1 month to decompress. I love sushi, so the plan is just to eat my weight in it and not look at my phone for ten days.

Stephen Giang 0:38

That sounds amazing. You're going to have a blast. I actually went to South Korea and Vietnam back in January for my wedding, and I'm planning my own trip to Japan soon. It’s a great place to unplug. Anyway, I am Stephen Giang, and let's get this intake officially started. I've got you down as John Doe, representing Acme Innovations LLC, right?

John Doe 1:02

Yep, that's right. Honestly, I'm just exhausted by the administrative side of this startup. I just want to get the legal representation for entity formation and trademark registration out of the way so we can actually build the product.

Stephen Giang 1:18

Totally understand. Let's actually start with the brand, since you mentioned it. A big goal of ours—call it our first service thesis—will be to protect your primary software brand name across the US. We'll achieve that by doing a USPTO Trademark Filing for one class. That specific service is a flat fee of $1,200.

John Doe 1:40

Okay, that sounds fine. Hey, before I forget, let me give you my co-founder's info just in case you can't reach me. Her name is Jane Smith. You can reach her at 555-987-6543.

Stephen Giang 1:55

Got it. And what's her address?

John Doe 1:58

Her personal spot is 789 Partner Drive, San Diego, California 92103. But she'll mostly be working out of our new office. We just signed the lease. That's 456 Startup Way, Suite 100, San Diego, California 92102. You should probably use that as our official business address for the company as well.

Stephen Giang 2:20

Perfect, I'll update the business address to Startup Way. Now, going back to Jane being your co-founder—this brings up our second service thesis. We really need to establish a clear operating structure for multiple founders.

John Doe 2:35

Yeah, we definitely do. Man, I've had so many friends going through messy separations lately. Honestly, just a weird quirk about me—I don't ever want to hear about someone's divorce. It just kills my mood entirely. So please, let's make sure our founder paperwork is airtight so Jane and I never end up in a "business divorce."

Stephen Giang 3:00

I hear you loud and clear. No divorce talk, just solid contracts. To prevent that, the drafting of a multi-member operating agreement is going to be crucial. I charge $2,500 for that. And of course, before we do that, we actually have to create the company. The LLC entity formation and state filing will be a flat $1,500.

John Doe 3:25

Okay, so I've got the LLC, the operating agreement, and the trademark. Let me get you my personal contact stuff while I'm thinking about it. My cell is 555-123-4567. Email is StephenG753@gmail.com. And my home address is 123 Residential Avenue, San Diego, California 92101.

Stephen Giang 3:50

Excellent. Let's talk about how the hourly billing works for when you inevitably have random questions for me down the road. I require an hourly services initial retainer of $2,000.

John Doe 4:05

How does the replenishment on that work? I hate surprise bills.

Stephen Giang 4:10

No surprises. We track our time against that two grand. If the balance ever drops to the hourly services minimum retainer of $500, we'll hit your card for an hourly services working retainer payment of $1,000 to bump it back up. By the way, if you email me on a Saturday, I might be slow to reply. I run a private math tutoring business on the weekends and I spend way too much time tinkering with my Linux home server.

John Doe 4:35

Haha, understood. Nerds unite. So what's the financial damage for today?

Stephen Giang 4:41

So, you'll owe the sum of those three flat fee services we discussed, plus the initial hourly retainer deposit. I'll put the total fees and deposits on the final invoice and email it over to you this afternoon.

John Doe 4:55

Sounds like a plan, Stephen. Thanks.`;

const SHEET_JSON = {
    response: {
        response_type: "dynamic_ui",
        components: [
            {
                type: "text",
                content: "We have successfully parsed the transcript. Please review the CSV below, and feel free to edit (Only View for Demo) the Google Sheet: <a href=\"https://docs.google.com/spreadsheets/d/1NTkbMLgD4Xx0UyxTKvUn4uAZmzThXSlgRerup9Vjm9I/edit?gid=0#gid=0\" target=\"_blank\" style=\"color: #2563eb; text-decoration: underline;\">Google Sheet</a>"
            },
            {
                type: "google_sheet",
                url: "https://docs.google.com/spreadsheets/d/1NTkbMLgD4Xx0UyxTKvUn4uAZmzThXSlgRerup9Vjm9I/edit?gid=0#gid=0",
                title: "Engagement Letter - Acme Innovations LLC - Values",
                editable: true
            },
            {
                type: "button_group",
                buttons: [
                    {
                        label: "Stop & Cancel",
                        variant: "danger",
                        action: "reset"
                    },
                    {
                        label: "Continue to Form",
                        variant: "primary",
                        action: "webhook"
                    }
                ]
            }
        ]
    }
};

const DOC_JSON = {
    response: {
        response_type: "dynamic_ui",
        components: [
            {
                type: "text",
                content: "We have successfully produced the Engagement Agreement. Please review the Doc below, and feel free to edit (Only View for Demo) the Google Doc: <a href=\"https://docs.google.com/document/d/1CebgdgSKSt8PQ3MqfnQnnGJuTPjd7QadAFvuedO_V7A/edit\" target=\"_blank\" style=\"color: #2563eb; text-decoration: underline;\">Google Doc</a>"
            },
            {
                type: "google_doc",
                url: "https://docs.google.com/document/d/1CebgdgSKSt8PQ3MqfnQnnGJuTPjd7QadAFvuedO_V7A/edit",
                title: "Engagement Letter - Acme Innovations LLC",
                editable: true
            },
            {
                type: "button_group",
                buttons: [
                    {
                        label: "Stop & Cancel",
                        variant: "danger",
                        action: "reset"
                    },
                    {
                        label: "Continue to Clio",
                        variant: "primary",
                        action: "webhook"
                    }
                ]
            }
        ]
    }
};

const CLIO_IMAGES = [
    { src: "/demo-assets/clio/matter-output.png", alt: "Clio Matter Details" },
    { src: "/demo-assets/clio/matter_doc_upload.png", alt: "Clio Contacts" },
    { src: "/demo-assets/clio/contact_notes.png", alt: "Clio Notes" },
    { src: "/demo-assets/clio/email_ea.png", alt: "Clio Tasks" }
];

const MeetingToClio = ({ navigate }) => {
    const [step, setStep] = useState('upload'); // upload | processing-1 | sheet | processing-2 | doc | processing-3 | images
    const [selectedImageIdx, setSelectedImageIdx] = useState(null);

    const processTo = async (nextStep) => {
        let processingStep = 'processing-1';
        if (nextStep === 'sheet') processingStep = 'processing-1';
        else if (nextStep === 'doc') processingStep = 'processing-2';
        else if (nextStep === 'images') processingStep = 'processing-3';

        setStep(processingStep);
        await new Promise(resolve => setTimeout(resolve, 3000));
        setStep(nextStep);
    };

    const handleAction = (action) => {
        if (action === 'reset') {
            setStep('upload');
        } else if (action === 'webhook') {
            if (step === 'sheet') processTo('doc');
            else if (step === 'doc') processTo('images');
        }
    };

    const renderDynamicUI = (payload) => {
        return (
            <div className="space-y-8 animate-in fade-in">
                {payload.response.components.map((comp, idx) => {
                    if (comp.type === 'text') {
                        return <p key={idx} className="text-slate-700" dangerouslySetInnerHTML={{ __html: comp.content }}></p>;
                    }
                    if (comp.type === 'google_sheet' || comp.type === 'google_doc') {
                        let embedUrl = comp.url;
                        if (comp.editable && embedUrl.includes("/edit") && !embedUrl.includes("rm=minimal")) {
                            const [urlPath, hash] = embedUrl.split("#");
                            const newUrlPath = urlPath + (urlPath.includes("?") ? "&rm=minimal" : "?rm=minimal");
                            embedUrl = hash ? `${newUrlPath}#${hash}` : newUrlPath;
                        }

                        return (
                            <div key={idx} className="w-full h-[500px] border border-slate-200 rounded-xl overflow-hidden shadow-sm bg-white mt-6">
                                <iframe src={embedUrl} className="w-full h-full border-none" title={comp.title} />
                            </div>
                        );
                    }
                    if (comp.type === 'button_group') {
                        return (
                            <div key={idx} className="flex flex-col sm:flex-row justify-center gap-4 pt-4 mt-6 border-t border-slate-100">
                                {comp.buttons.map((btn, bidx) => (
                                    <Button 
                                        key={bidx} 
                                        variant={btn.variant === 'danger' ? 'outline' : 'primary'} 
                                        onClick={() => handleAction(btn.action)}
                                    >
                                        {btn.label}
                                    </Button>
                                ))}
                            </div>
                        );
                    }
                    return null;
                })}
            </div>
        );
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
            <Button
                variant="outline"
                onClick={() => navigate('administrative')}
                className="mb-8 border-none px-0 hover:bg-transparent justify-start"
            >
                <ChevronLeft className="w-5 h-5" /> Back to Administrative
            </Button>

            <div className="bg-white rounded-xl shadow-lg border border-slate-200 min-h-[600px] flex flex-col">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div>
                        <h2 className="font-serif text-2xl font-bold text-slate-800">Meeting to Clio Workflow</h2>
                        <p className="text-sm text-slate-500">Automated intake extraction</p>
                    </div>
                </div>

                <div className="p-8 flex-1">
                    {/* UPLOAD STEP */}
                    {step === 'upload' && (
                        <div className="h-full flex flex-col items-center gap-6">
                            <div className="w-full flex-1 flex flex-col">
                                <p className="text-sm font-medium text-slate-600 mb-3 flex items-center gap-2">
                                    <FileText className="w-4 h-4" /> Meeting Transcript (.txt)
                                </p>
                                <textarea
                                    readOnly
                                    value={TRANSCRIPT}
                                    className="w-full flex-1 min-h-[400px] p-4 rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm text-slate-700"
                                    style={{ minHeight: '400px', resize: 'none' }}
                                />
                            </div>
                            <Button onClick={() => processTo('sheet')} className="w-full sm:w-auto px-10">
                                <Upload className="w-5 h-5" /> Upload Transcript
                            </Button>
                        </div>
                    )}

                    {/* PROCESSING STEPS */}
                    {step.startsWith('processing') && (
                        <div className="h-full flex flex-col items-center justify-center text-center py-20">
                            <Loader2 className="w-16 h-16 text-slate-800 animate-spin mb-6" />
                            <h3 className="text-2xl font-serif text-slate-800 mb-2">
                                {step === 'processing-1' ? 'Parsing Transcript' : 
                                 step === 'processing-2' ? 'Generating Document' : 
                                 'Syncing to Clio'}
                            </h3>
                            <p className="text-slate-500">Executing background workflows…</p>
                            <div className="w-64 h-2 bg-slate-100 rounded-full mt-8 overflow-hidden">
                                <div className="h-full bg-blue-500 animate-pulse rounded-full w-2/3" />
                            </div>
                        </div>
                    )}

                    {/* SHEET STEP */}
                    {step === 'sheet' && renderDynamicUI(SHEET_JSON)}

                    {/* DOC STEP */}
                    {step === 'doc' && renderDynamicUI(DOC_JSON)}

                    {/* IMAGES STEP */}
                    {step === 'images' && (
                        <div className="animate-in fade-in slide-in-from-bottom-4">
                            <div className="text-center mb-8">
                                <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">Clio Sync Complete</h3>
                                <p className="text-slate-600">The matter has been successfully populated in Clio.</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {CLIO_IMAGES.map((img, idx) => (
                                    <img 
                                        key={idx}
                                        src={img.src} 
                                        alt={img.alt} 
                                        className="w-full h-auto rounded-lg border border-slate-200 shadow-sm cursor-pointer hover:opacity-90 transition-opacity" 
                                        onClick={() => setSelectedImageIdx(idx)}
                                    />
                                ))}
                            </div>
                            <div className="flex justify-center mt-8">
                                <Button onClick={() => setStep('upload')} variant="outline">
                                    Start New Demo
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* IMAGE MODAL */}
            {selectedImageIdx !== null && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm animate-in fade-in p-4 sm:p-8"
                    onClick={() => setSelectedImageIdx(null)}
                >
                    <button 
                        className="absolute top-6 right-6 text-white hover:text-slate-300 transition-colors p-2"
                        onClick={() => setSelectedImageIdx(null)}
                    >
                        <X className="w-8 h-8" />
                    </button>
                    
                    <button 
                        className="absolute left-4 sm:left-12 text-white hover:text-slate-300 transition-colors p-2"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedImageIdx(prev => (prev === 0 ? CLIO_IMAGES.length - 1 : prev - 1));
                        }}
                    >
                        <ChevronLeft className="w-12 h-12" />
                    </button>

                    <div className="relative max-w-6xl max-h-full w-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
                        <img 
                            src={CLIO_IMAGES[selectedImageIdx].src} 
                            alt={CLIO_IMAGES[selectedImageIdx].alt} 
                            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
                        />
                    </div>

                    <button 
                        className="absolute right-4 sm:right-12 text-white hover:text-slate-300 transition-colors p-2"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedImageIdx(prev => (prev === CLIO_IMAGES.length - 1 ? 0 : prev + 1));
                        }}
                    >
                        <ChevronRight className="w-12 h-12" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default MeetingToClio;
