/**
 * IELTS Listening Test Audio Generator
 * Uses Eleven Labs API to generate realistic audio for IELTS practice tests
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

// Eleven Labs Configuration
const ELEVEN_LABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const ELEVEN_LABS_API_URL = 'api.elevenlabs.io';

if (!ELEVEN_LABS_API_KEY) {
    console.error('Error: ELEVENLABS_API_KEY environment variable is not set');
    console.log('Usage: ELEVENLABS_API_KEY=your_key node generate-audio.js');
    process.exit(1);
}

// Voice IDs for different speakers
const VOICES = {
    RACHEL: '21m00Tcm4TlvDq8ikWAM',      // Female - Receptionist, Tutor
    BELLA: 'EXAVITQu4vr4xnSDxMaL',       // Female - Patient, Student 1
    ARNOLD: 'VR6AewLTigWG4xSOukaG',      // Male - Lecturer
    ADAM: 'pNInz6obpgDQGcFmaJgB',        // Male - Student 2
};

// Output directory for audio files
const OUTPUT_DIR = path.join(__dirname, 'audio');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

/**
 * Generate speech using Eleven Labs API
 */
async function generateSpeech(text, voiceId, outputFilename) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({
            text: text,
            model_id: 'eleven_monolingual_v1',
            voice_settings: {
                stability: 0.5,
                similarity_boost: 0.75
            }
        });

        const options = {
            hostname: ELEVEN_LABS_API_URL,
            port: 443,
            path: `/v1/text-to-speech/${voiceId}`,
            method: 'POST',
            headers: {
                'Accept': 'audio/mpeg',
                'xi-api-key': ELEVEN_LABS_API_KEY,
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = https.request(options, (res) => {
            if (res.statusCode !== 200) {
                let errorData = '';
                res.on('data', chunk => errorData += chunk);
                res.on('end', () => {
                    reject(new Error(`API Error ${res.statusCode}: ${errorData}`));
                });
                return;
            }

            const chunks = [];
            res.on('data', (chunk) => chunks.push(chunk));
            res.on('end', () => {
                const buffer = Buffer.concat(chunks);
                const outputPath = path.join(OUTPUT_DIR, outputFilename);
                fs.writeFileSync(outputPath, buffer);
                console.log(`Generated: ${outputFilename}`);
                resolve(outputPath);
            });
        });

        req.on('error', (e) => {
            reject(e);
        });

        req.write(postData);
        req.end();
    });
}

/**
 * Generate audio with a pause between segments
 */
function addPause(seconds) {
    // This creates a silence indicator for concatenation
    return { type: 'pause', duration: seconds };
}

// ============================================
// SECTION 1: Medical Appointment Conversation
// ============================================
const section1Script = [
    { speaker: 'RACHEL', text: "Good morning, City Medical Centre. How can I help you?" },
    { speaker: 'BELLA', text: "Hi, I'd like to book an appointment with Doctor Williams please." },
    { speaker: 'RACHEL', text: "Of course. Can I take your name?" },
    { speaker: 'BELLA', text: "Yes, it's Sarah Mitchell. That's S-A-R-A-H, Mitchell, M-I-T-C-H-E-L-L." },
    { speaker: 'RACHEL', text: "Thank you, Sarah. And your date of birth?" },
    { speaker: 'BELLA', text: "Fifteenth of March, nineteen eighty-five." },
    { speaker: 'RACHEL', text: "And your Medicare card number?" },
    { speaker: 'BELLA', text: "It's two, four, nine, eight, five, seven, six, three, two, one." },
    { speaker: 'RACHEL', text: "Perfect. What's the appointment for today?" },
    { speaker: 'BELLA', text: "I've been having persistent headaches for about two weeks now. They're getting quite severe." },
    { speaker: 'RACHEL', text: "I'm sorry to hear that. Would you prefer a morning or afternoon appointment?" },
    { speaker: 'BELLA', text: "Morning would be best. Maybe around nine thirty if possible?" },
    { speaker: 'RACHEL', text: "Let me check... Yes, we have nine thirty available on Thursday. Does that work for you?" },
    { speaker: 'BELLA', text: "That's perfect, thank you." },
    { speaker: 'RACHEL', text: "Great. Now, please remember to bring a list of any current medications you're taking. Doctor Williams will need to review those." },
    { speaker: 'BELLA', text: "Yes, I'll make sure to bring that. Is there a fee for the consultation?" },
    { speaker: 'RACHEL', text: "The standard consultation fee is eighty-five dollars. However, you'll receive a Medicare rebate of around thirty-eight dollars." },
    { speaker: 'BELLA', text: "That's fine. Where exactly is the clinic located?" },
    { speaker: 'RACHEL', text: "We're on the third floor of the Westfield Medical Building, opposite the main shopping centre. The entrance is on George Street." },
    { speaker: 'BELLA', text: "Okay, third floor. And should I arrive early?" },
    { speaker: 'RACHEL', text: "Yes, please arrive fifteen minutes before your appointment time. You'll need to complete some paperwork if you're a new patient." },
    { speaker: 'BELLA', text: "Perfect. Thank you so much for your help." },
    { speaker: 'RACHEL', text: "You're welcome. We'll see you on Thursday at nine thirty. Have a good day!" }
];

// ============================================
// SECTION 2: Hospital Orientation Monologue
// ============================================
const section2Script = `
Welcome to St. Mary's Hospital orientation for new nursing staff. I'm Jenny Thompson, the Staff Development Coordinator, and today I'll explain everything you need to know about our facilities and procedures.

Let me begin with the layout of the hospital. Training sessions for new staff are held in the Education Centre, which is located in Building C, just past the main cafeteria. You'll have your first session there tomorrow morning at eight AM.

Your staff ID cards are very important and must be worn at all times. These can be collected from Human Resources on Level Two. Please bring your passport or driver's license for identification purposes.

Now, regarding emergency codes. In the event of a cardiac arrest, we use Code Blue. When you hear Code Blue announced over the PA system, the resuscitation team will respond immediately. Make sure you're familiar with the location of defibrillators on your ward.

Let me explain our uniform policy. All nursing staff are required to wear closed-toe shoes for safety reasons. Sandals and open-toe footwear are not permitted in clinical areas. Your uniform must be clean and pressed at all times.

Shift handover meetings are crucial for patient safety. These begin at seven AM for morning shift and seven PM for night shift. You must attend the full handover and take detailed notes about your assigned patients.

New staff must complete online training modules within two weeks of starting. This includes infection control, manual handling, and medication administration. You can access these through the staff intranet.

The staff cafeteria is located on the ground floor and is open from six AM to ten PM daily. Hot meals are served until eight PM. There are also vending machines available twenty-four hours for night shift staff.

Parking permits are essential if you're driving to work. These can be obtained from Security Services in the basement level. The monthly fee is forty-five dollars, deducted directly from your salary.

Each new nurse is assigned a mentor for the first three months of employment. Your mentor will guide you through ward procedures and answer any questions you might have.

If you have any queries about payroll, leave entitlements, or other employment matters, please contact Human Resources. The direct line is extension four, two, five, six.

That concludes our orientation overview. Are there any questions?
`;

// ============================================
// SECTION 3: Academic Discussion
// ============================================
const section3Script = [
    { speaker: 'RACHEL', text: "Good afternoon everyone. Today we're going to discuss patient communication strategies in healthcare settings. Let's start by reviewing what you've read about active listening. Michael, what are your thoughts?" },
    { speaker: 'ADAM', text: "Well, from what I read, active listening is absolutely crucial in nursing. It involves not just hearing what the patient says, but really understanding their concerns. This includes maintaining eye contact, nodding to show understanding, and avoiding interrupting." },
    { speaker: 'RACHEL', text: "Excellent points. And Emma, what about the importance of asking open-ended questions?" },
    { speaker: 'BELLA', text: "Open-ended questions encourage patients to share more information. Instead of asking 'Are you in pain?', which only requires a yes or no answer, we should ask 'Can you describe how you're feeling?' This gives us much more useful information." },
    { speaker: 'ADAM', text: "But what about cultural differences? I've noticed that some patients from certain backgrounds might not feel comfortable making direct eye contact, or they might prefer to have a family member present during consultations." },
    { speaker: 'RACHEL', text: "That's an excellent observation, Michael. Cultural competence is essential in modern healthcare. Different cultures have varying expectations about personal space, touch, and who should be involved in medical decisions." },
    { speaker: 'BELLA', text: "I've read that in some Asian cultures, it's considered disrespectful for younger people to maintain prolonged eye contact with older individuals. So we need to adapt our communication style accordingly." },
    { speaker: 'RACHEL', text: "Precisely. And this extends to how we explain medical procedures and obtain consent. Some cultures place greater emphasis on collective decision-making rather than individual autonomy." },
    { speaker: 'ADAM', text: "What about language barriers? Even with interpreters, nuances can be lost in translation." },
    { speaker: 'RACHEL', text: "Great question. When using interpreters, speak directly to the patient, not the interpreter. Use simple language, avoid medical jargon, and check understanding by asking the patient to repeat key information back to you." },
    { speaker: 'BELLA', text: "I think documentation is also important. We should record any communication challenges and strategies that worked well for future reference." },
    { speaker: 'RACHEL', text: "Absolutely. Clear documentation ensures continuity of care and helps other staff members communicate effectively with that patient. Now, let's discuss some specific scenarios you might encounter in clinical practice." }
];

// ============================================
// SECTION 4: Academic Lecture
// ============================================
const section4Script = `
Good afternoon, and welcome to today's lecture on the evolution of healthcare systems in Australia. I'm Professor David Chen, and I'll be covering the historical development and current structure of our healthcare system.

Let's begin with some historical context. The Medicare system as we know it today was introduced in nineteen eighty-four under the Hawke Labor government. However, the foundations were laid much earlier with the original Medibank program in nineteen seventy-five.

The key principle behind Medicare is universal access to healthcare. Every Australian citizen and permanent resident is entitled to free or subsidised treatment in public hospitals. This is funded through the Medicare levy, which is currently set at two percent of taxable income.

Now, let's examine the structure of healthcare funding. The Commonwealth Government provides approximately forty-five percent of total health funding. This covers Medicare benefits, pharmaceutical subsidies through the PBS, and aged care services. State and territory governments contribute around twenty-seven percent, primarily funding public hospital operations.

Private health insurance plays a significant role in our hybrid system. Currently, about forty-four percent of Australians hold some form of private health cover. The government encourages private insurance through the Private Health Insurance Rebate and the Medicare Levy Surcharge for higher income earners.

One of the major challenges facing our healthcare system is the aging population. By twenty-fifty, it's estimated that nearly twenty-five percent of Australians will be aged sixty-five or older. This demographic shift will significantly increase demand for healthcare services, particularly in areas like aged care, chronic disease management, and palliative care.

Another challenge is the geographic distribution of healthcare services. Rural and remote areas often struggle with workforce shortages. The average number of doctors per hundred thousand people in major cities is approximately four hundred thirty-five, compared to just one hundred seventy-six in remote areas.

To address these disparities, various initiatives have been implemented. These include the Rural Health Outreach Fund, which provides visiting specialist services to underserved areas, and the Bonded Medical Places Scheme, which requires medical graduates to work in areas of workforce shortage.

Looking at international comparisons, Australia's healthcare system consistently ranks among the best globally. The Commonwealth Fund ranked Australia fourth out of eleven developed nations for overall healthcare performance. We particularly excel in access, equity, and administrative efficiency.

However, there's always room for improvement. Areas requiring attention include reducing wait times for elective surgery, improving mental health services, and better integrating primary care with hospital services.

The future of Australian healthcare will likely involve greater use of technology. Telehealth services, electronic health records, and artificial intelligence in diagnostics are already transforming how we deliver care.

In conclusion, understanding the structure and challenges of our healthcare system is essential for all healthcare professionals. As nurses, you'll be at the forefront of implementing system improvements and advocating for patients within this complex framework.

That concludes today's lecture. The key points to remember for your examination are the nineteen eighty-four introduction of Medicare, the split funding between Commonwealth and State governments, and the challenges of an aging population and rural healthcare access.

I'll take any questions now.
`;

/**
 * Main function to generate all audio files
 */
async function generateAllAudio() {
    console.log('Starting audio generation...\n');

    try {
        // Generate Section 1 - Conversation
        console.log('=== SECTION 1: Medical Appointment ===');
        for (let i = 0; i < section1Script.length; i++) {
            const segment = section1Script[i];
            const voiceId = VOICES[segment.speaker];
            const filename = `section1_${String(i + 1).padStart(2, '0')}.mp3`;
            await generateSpeech(segment.text, voiceId, filename);
            // Add small delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 500));
        }

        // Generate Section 2 - Monologue
        console.log('\n=== SECTION 2: Hospital Orientation ===');
        await generateSpeech(section2Script, VOICES.RACHEL, 'section2_full.mp3');

        // Generate Section 3 - Discussion
        console.log('\n=== SECTION 3: Academic Discussion ===');
        for (let i = 0; i < section3Script.length; i++) {
            const segment = section3Script[i];
            const voiceId = VOICES[segment.speaker];
            const filename = `section3_${String(i + 1).padStart(2, '0')}.mp3`;
            await generateSpeech(segment.text, voiceId, filename);
            await new Promise(resolve => setTimeout(resolve, 500));
        }

        // Generate Section 4 - Lecture
        console.log('\n=== SECTION 4: Academic Lecture ===');
        await generateSpeech(section4Script, VOICES.ARNOLD, 'section4_full.mp3');

        console.log('\n=== Audio generation complete! ===');
        console.log(`Files saved to: ${OUTPUT_DIR}`);

        // Generate manifest file for the web player
        generateManifest();

    } catch (error) {
        console.error('Error generating audio:', error);
    }
}

/**
 * Generate a manifest file for the audio player
 */
function generateManifest() {
    const manifest = {
        sections: [
            {
                id: 1,
                title: 'Medical Appointment Booking',
                type: 'conversation',
                files: section1Script.map((_, i) => `section1_${String(i + 1).padStart(2, '0')}.mp3`)
            },
            {
                id: 2,
                title: 'Hospital Orientation',
                type: 'monologue',
                files: ['section2_full.mp3']
            },
            {
                id: 3,
                title: 'Academic Discussion',
                type: 'discussion',
                files: section3Script.map((_, i) => `section3_${String(i + 1).padStart(2, '0')}.mp3`)
            },
            {
                id: 4,
                title: 'Academic Lecture',
                type: 'lecture',
                files: ['section4_full.mp3']
            }
        ]
    };

    fs.writeFileSync(
        path.join(OUTPUT_DIR, 'manifest.json'),
        JSON.stringify(manifest, null, 2)
    );
    console.log('Generated manifest.json');
}

// Export for use as module
module.exports = {
    generateAllAudio,
    generateSpeech,
    VOICES,
    section1Script,
    section2Script,
    section3Script,
    section4Script
};

// Run if called directly
if (require.main === module) {
    generateAllAudio();
}
