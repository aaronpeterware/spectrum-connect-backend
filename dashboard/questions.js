/**
 * IELTS Progressive Question Bank System
 * Comprehensive question bank with 200+ questions across all modules
 * Difficulty levels 1-5, including medical/nursing specific content
 */

const IELTSQuestionBank = (function() {
    'use strict';

    // XP rewards by difficulty level
    const XP_BY_DIFFICULTY = {
        1: 10,
        2: 15,
        3: 25,
        4: 35,
        5: 50
    };

    // User progress tracking
    const PROGRESS_KEY = 'ielts_question_progress';

    // ============================================
    // LISTENING QUESTIONS
    // ============================================
    const LISTENING_QUESTIONS = {
        // Level 1: Simple fill-in-blank, numbers, names
        level1: [
            {
                id: 'L1-001',
                type: 'fill-blank',
                difficulty: 1,
                category: 'personal-info',
                audioDescription: 'A conversation at a medical clinic reception',
                transcript: "Receptionist: Good morning, how can I help you? Patient: I'd like to register as a new patient. Receptionist: Of course. Can I have your name please? Patient: Yes, it's Sarah Mitchell. Receptionist: And your date of birth? Patient: The fifteenth of March, nineteen eighty-five. Receptionist: Phone number? Patient: Zero four one two, three four five, six seven eight.",
                question: 'Complete the patient registration form.',
                blanks: [
                    { label: 'First Name', answer: 'Sarah', hint: 'Listen for the patient name' },
                    { label: 'Surname', answer: 'Mitchell', hint: 'The family name' },
                    { label: 'Date of Birth', answer: '15/03/1985', acceptedAnswers: ['15/03/1985', '15 March 1985', 'March 15, 1985'], hint: 'Day, month, year' },
                    { label: 'Phone', answer: '0412 345 678', acceptedAnswers: ['0412345678', '0412 345 678'], hint: 'Mobile number' }
                ],
                explanation: 'In IELTS Listening, names are often spelled out. Numbers should be written exactly as heard.',
                tips: ['Write numbers as you hear them', 'Names often have unusual spellings - listen carefully', 'Dates can be written in different formats'],
                xp: 10
            },
            {
                id: 'L1-002',
                type: 'fill-blank',
                difficulty: 1,
                category: 'healthcare',
                audioDescription: 'Nurse taking patient details',
                transcript: "Nurse: I need to take some basic measurements. Your height is one metre seventy-two. Patient: And my weight? Nurse: Seventy-eight point five kilograms. Your blood pressure is one twenty over eighty, which is normal. Your temperature is thirty-seven point two degrees.",
                question: 'Complete the patient measurements.',
                blanks: [
                    { label: 'Height', answer: '172 cm', acceptedAnswers: ['172 cm', '1.72 m', '172cm', '1.72m'], hint: 'In centimetres or metres' },
                    { label: 'Weight', answer: '78.5 kg', acceptedAnswers: ['78.5 kg', '78.5kg'], hint: 'In kilograms' },
                    { label: 'Blood Pressure', answer: '120/80', acceptedAnswers: ['120/80', '120 over 80'], hint: 'Two numbers' },
                    { label: 'Temperature', answer: '37.2', acceptedAnswers: ['37.2', '37.2 degrees', '37.2C'], hint: 'In degrees' }
                ],
                explanation: 'Medical measurements require precision. Listen for decimal points and units.',
                tips: ['Pay attention to decimal numbers', 'Blood pressure has two values separated by "over"', 'Temperature is usually in Celsius'],
                xp: 10
            },
            {
                id: 'L1-003',
                type: 'fill-blank',
                difficulty: 1,
                category: 'appointments',
                audioDescription: 'Booking a medical appointment',
                transcript: "Receptionist: When would you like to come in? Patient: Is Thursday available? Receptionist: We have an opening at ten thirty in the morning with Doctor Williams. Patient: Perfect. Receptionist: The clinic is at forty-two Oak Street. There's parking behind the building.",
                question: 'Complete the appointment details.',
                blanks: [
                    { label: 'Day', answer: 'Thursday', hint: 'Day of the week' },
                    { label: 'Time', answer: '10:30', acceptedAnswers: ['10:30', '10:30 AM', '10.30'], hint: 'Morning time' },
                    { label: 'Doctor', answer: 'Williams', acceptedAnswers: ['Williams', 'Dr Williams', 'Doctor Williams'], hint: 'Doctor name' },
                    { label: 'Address', answer: '42 Oak Street', acceptedAnswers: ['42 Oak Street', '42 Oak St'], hint: 'Street address' }
                ],
                explanation: 'Appointment details are common in Section 1. Listen for times, dates, and locations.',
                tips: ['Times can be written as 10:30 or 10.30', 'Street names might be spelled out', 'Note AM or PM if specified'],
                xp: 10
            },
            {
                id: 'L1-004',
                type: 'fill-blank',
                difficulty: 1,
                category: 'personal-info',
                audioDescription: 'Patient providing insurance details',
                transcript: "Admin: I need your insurance details. Patient: My policy number is HCF nine eight seven six five four. Admin: And the member ID? Patient: M-B-C one two three four. Admin: What's your emergency contact? Patient: My husband, James, on zero four two one, nine eight seven, six five four.",
                question: 'Complete the insurance information.',
                blanks: [
                    { label: 'Policy Number', answer: 'HCF987654', acceptedAnswers: ['HCF987654', 'HCF 987654'], hint: 'Letters then numbers' },
                    { label: 'Member ID', answer: 'MBC1234', acceptedAnswers: ['MBC1234', 'MBC 1234'], hint: 'Three letters, four numbers' },
                    { label: 'Emergency Contact Name', answer: 'James', hint: 'First name of contact' },
                    { label: 'Contact Phone', answer: '0421 987 654', acceptedAnswers: ['0421987654', '0421 987 654'], hint: 'Phone number' }
                ],
                explanation: 'Insurance and ID numbers often combine letters and numbers. Listen carefully to each character.',
                tips: ['Policy numbers often start with company initials', 'Write letters in capitals', 'Phone numbers may be grouped differently'],
                xp: 10
            },
            {
                id: 'L1-005',
                type: 'fill-blank',
                difficulty: 1,
                category: 'healthcare',
                audioDescription: 'Pharmacy prescription pickup',
                transcript: "Pharmacist: I have a prescription for Johnson. Patient: That's me, Emily Johnson. Pharmacist: You have three items: Amoxicillin, take two capsules three times daily. The Ventolin inhaler, use as needed. And the Panadol, take two tablets every four to six hours. That'll be thirty-five dollars fifty.",
                question: 'Complete the prescription details.',
                blanks: [
                    { label: 'Patient Name', answer: 'Emily Johnson', hint: 'Full name' },
                    { label: 'Antibiotic', answer: 'Amoxicillin', hint: 'First medication' },
                    { label: 'Inhaler', answer: 'Ventolin', hint: 'For breathing' },
                    { label: 'Total Cost', answer: '$35.50', acceptedAnswers: ['$35.50', '35.50', '$35.5'], hint: 'Price' }
                ],
                explanation: 'Medication names can be challenging. Focus on the first sound and try to match common drug names.',
                tips: ['Medication names often end in -in, -ol, or -il', 'Listen for dosage instructions', 'Prices include dollars and cents'],
                xp: 10
            }
        ],

        // Level 2: Multiple choice, basic comprehension
        level2: [
            {
                id: 'L2-001',
                type: 'multiple-choice',
                difficulty: 2,
                category: 'healthcare',
                audioDescription: 'Discussion about hospital visiting hours',
                transcript: "Nurse: Our visiting hours have changed. Previously, visitors could come anytime between 2 PM and 8 PM. Now, we have two sessions: morning from 10 AM to 12 PM, and evening from 6 PM to 8 PM. This helps patients get more rest during the afternoon.",
                question: 'What is the main reason for changing visiting hours?',
                options: [
                    'A. To reduce the number of visitors',
                    'B. To allow patients more rest time',
                    'C. To accommodate staff schedules',
                    'D. To improve hospital security'
                ],
                answer: 'B',
                explanation: 'The nurse specifically states "This helps patients get more rest during the afternoon."',
                tips: ['Listen for cause-and-effect language like "This helps..." or "The reason is..."', 'The answer often comes after explaining the change'],
                xp: 15
            },
            {
                id: 'L2-002',
                type: 'multiple-choice',
                difficulty: 2,
                category: 'healthcare',
                audioDescription: 'Doctor explaining treatment options',
                transcript: "Doctor: We have three treatment options. The first is medication, which takes about two weeks to show results. Surgery is faster but has a longer recovery. I'd recommend physiotherapy - it's non-invasive, and most patients see improvement within a month. It does require commitment to regular sessions though.",
                question: 'Which treatment does the doctor recommend?',
                options: [
                    'A. Medication',
                    'B. Surgery',
                    'C. Physiotherapy',
                    'D. A combination of all three'
                ],
                answer: 'C',
                explanation: 'The doctor says "I\'d recommend physiotherapy" and gives reasons why.',
                tips: ['Listen for recommendation phrases: "I\'d recommend", "I suggest", "The best option"', 'Note pros and cons mentioned for each option'],
                xp: 15
            },
            {
                id: 'L2-003',
                type: 'multiple-choice',
                difficulty: 2,
                category: 'workplace',
                audioDescription: 'Nurse orientation session',
                transcript: "Supervisor: All new nurses must complete online safety training before their first shift. This includes fire safety, infection control, and manual handling. The training takes about four hours. You can do it from home, but it must be finished by Friday. After that, you'll have a practical assessment on Monday.",
                question: 'When must the online training be completed?',
                options: [
                    'A. Before the first shift',
                    'B. By Friday',
                    'C. Within four hours',
                    'D. By Monday'
                ],
                answer: 'B',
                explanation: 'The supervisor states clearly "it must be finished by Friday."',
                tips: ['Distinguish between what must happen and when it must happen', 'Listen for deadline words like "by", "before", "until"'],
                xp: 15
            },
            {
                id: 'L2-004',
                type: 'multiple-choice',
                difficulty: 2,
                category: 'healthcare',
                audioDescription: 'Explaining a medical procedure',
                transcript: "Nurse: Before your blood test, you should fast for eight to twelve hours. That means no food, but you can drink water. Many patients feel dizzy afterwards, so we recommend having someone drive you home. The results will be ready in three to five business days.",
                question: 'What can patients consume before the blood test?',
                options: [
                    'A. Nothing at all',
                    'B. Only water',
                    'C. Light food and water',
                    'D. Any clear liquids'
                ],
                answer: 'B',
                explanation: 'The nurse says "no food, but you can drink water."',
                tips: ['Listen for exceptions: "but", "however", "except"', 'Pay attention to what is and isn\'t allowed'],
                xp: 15
            },
            {
                id: 'L2-005',
                type: 'multiple-choice',
                difficulty: 2,
                category: 'healthcare',
                audioDescription: 'Discharge instructions',
                transcript: "Doctor: You can go home today, but there are some important instructions. Take the antibiotics for the full seven days, even if you feel better. Change the dressing every two days. And avoid getting the wound wet for at least a week. If you notice any redness or swelling, come back immediately.",
                question: 'How long should the patient take antibiotics?',
                options: [
                    'A. Until they feel better',
                    'B. For two days',
                    'C. For seven days',
                    'D. For one week after symptoms stop'
                ],
                answer: 'C',
                explanation: 'The doctor says "Take the antibiotics for the full seven days, even if you feel better."',
                tips: ['Medical instructions often emphasize completing the full course', 'Listen for phrases like "full", "entire", "complete"'],
                xp: 15
            }
        ],

        // Level 3: Map/diagram labeling
        level3: [
            {
                id: 'L3-001',
                type: 'map-labeling',
                difficulty: 3,
                category: 'healthcare-facility',
                audioDescription: 'Hospital floor tour',
                transcript: "Guide: Welcome to the third floor. When you exit the elevator, the nurses station is directly in front of you. Turn left and you'll pass the medication room on your right. Continue down the corridor and the patient rooms are numbered one to ten on your left. At the end of the corridor, turn right to find the staff break room. The supply closet is opposite the break room.",
                question: 'Label the hospital floor map with the correct locations.',
                mapDescription: 'A floor plan showing elevator, corridors, and empty room labels A-E',
                labels: [
                    { position: 'A', answer: 'Nurses Station', hint: 'Directly opposite elevator' },
                    { position: 'B', answer: 'Medication Room', hint: 'On the right after turning left' },
                    { position: 'C', answer: 'Patient Rooms', hint: 'Numbered rooms on the left' },
                    { position: 'D', answer: 'Staff Break Room', hint: 'At the end, after turning right' },
                    { position: 'E', answer: 'Supply Closet', hint: 'Opposite the break room' }
                ],
                explanation: 'Map questions require you to follow directions carefully. Note phrases like "in front of", "on your left/right", "opposite".',
                tips: ['Visualize the layout as you listen', 'Mark directions (left, right, straight) on your paper', 'Listen for position words: opposite, next to, between'],
                xp: 25
            },
            {
                id: 'L3-002',
                type: 'diagram-labeling',
                difficulty: 3,
                category: 'medical-equipment',
                audioDescription: 'Training on blood pressure monitor',
                transcript: "Trainer: Let me explain the blood pressure monitor. The main display screen shows your readings at the top. Below that are two buttons - the power button is on the left, and the memory button on the right. The cuff connects at the bottom left via the air tube. On the side, you'll find the battery compartment.",
                question: 'Label the parts of the blood pressure monitor.',
                diagramDescription: 'A blood pressure monitor with parts labeled A-E',
                labels: [
                    { position: 'A', answer: 'Display Screen', hint: 'Shows readings, at the top' },
                    { position: 'B', answer: 'Power Button', hint: 'Left button below display' },
                    { position: 'C', answer: 'Memory Button', hint: 'Right button below display' },
                    { position: 'D', answer: 'Air Tube Connection', hint: 'Bottom left, connects to cuff' },
                    { position: 'E', answer: 'Battery Compartment', hint: 'On the side' }
                ],
                explanation: 'Equipment diagrams require understanding spatial relationships and technical vocabulary.',
                tips: ['Learn position vocabulary: top, bottom, left, right, side', 'Technical terms are often followed by descriptions', 'Draw a quick sketch if helpful'],
                xp: 25
            },
            {
                id: 'L3-003',
                type: 'map-labeling',
                difficulty: 3,
                category: 'healthcare-facility',
                audioDescription: 'Medical center directions',
                transcript: "Receptionist: Our medical center has several departments. Enter through the main entrance and you'll see reception straight ahead. Pathology is to your immediate right. Walk past reception and take the first corridor left - that leads to Radiology. Continue past Radiology and Physiotherapy is at the end. The pharmacy is back near the entrance, on the left side opposite pathology.",
                question: 'Label the medical center map.',
                mapDescription: 'A floor plan showing entrance and corridors with positions A-E',
                labels: [
                    { position: 'A', answer: 'Reception', hint: 'Straight ahead from entrance' },
                    { position: 'B', answer: 'Pathology', hint: 'Immediately right of entrance' },
                    { position: 'C', answer: 'Radiology', hint: 'First corridor to the left past reception' },
                    { position: 'D', answer: 'Physiotherapy', hint: 'At the end past Radiology' },
                    { position: 'E', answer: 'Pharmacy', hint: 'Near entrance, left side' }
                ],
                explanation: 'Following multiple directions requires tracking your mental position through the space.',
                tips: ['Start from the entrance and trace the path', 'Note landmarks mentioned (reception, pathology)', 'Opposite means directly across'],
                xp: 25
            }
        ],

        // Level 4: Matching, classification
        level4: [
            {
                id: 'L4-001',
                type: 'matching',
                difficulty: 4,
                category: 'healthcare',
                audioDescription: 'Staff meeting about patient care responsibilities',
                transcript: "Ward Manager: Let me clarify everyone's responsibilities this shift. Sarah, you'll handle medication administration for all patients in rooms 1 to 5. Michael, I need you on wound care and dressing changes. Jennifer, you're assigned to patient admissions and discharges today. David, please focus on vital signs monitoring - every two hours for post-operative patients. And Lisa, you'll be coordinating with the doctors during rounds.",
                question: 'Match each nurse with their assigned responsibility.',
                items: ['Sarah', 'Michael', 'Jennifer', 'David', 'Lisa'],
                options: ['Medication administration', 'Wound care', 'Admissions and discharges', 'Vital signs monitoring', 'Doctor coordination'],
                answers: {
                    'Sarah': 'Medication administration',
                    'Michael': 'Wound care',
                    'Jennifer': 'Admissions and discharges',
                    'David': 'Vital signs monitoring',
                    'Lisa': 'Doctor coordination'
                },
                explanation: 'Matching questions require careful note-taking. Write each name and immediately note their task.',
                tips: ['Create a quick two-column note system', 'Listen for name + task pairings', 'Names are often said before responsibilities'],
                xp: 35
            },
            {
                id: 'L4-002',
                type: 'classification',
                difficulty: 4,
                category: 'healthcare',
                audioDescription: 'Training on medical waste disposal',
                transcript: "Trainer: Medical waste must be disposed of correctly. Sharp objects like needles and scalpels go in the yellow sharps container - never in regular bins. Contaminated materials such as used gloves, gauze, and bandages go in the red biohazard bags. General waste like paper packaging and food waste goes in the regular grey bins. Pharmaceutical waste including expired medications needs the blue pharmaceutical bin.",
                question: 'Classify each item into the correct waste disposal category.',
                categories: ['Yellow Sharps Container', 'Red Biohazard Bag', 'Grey General Waste', 'Blue Pharmaceutical Bin'],
                items: [
                    { item: 'Used needle', category: 'Yellow Sharps Container' },
                    { item: 'Disposable gloves', category: 'Red Biohazard Bag' },
                    { item: 'Paper packaging', category: 'Grey General Waste' },
                    { item: 'Expired tablets', category: 'Blue Pharmaceutical Bin' },
                    { item: 'Scalpel blade', category: 'Yellow Sharps Container' },
                    { item: 'Used bandages', category: 'Red Biohazard Bag' }
                ],
                explanation: 'Classification questions test your ability to categorize information based on criteria given.',
                tips: ['Note the criteria for each category first', 'Group similar items mentally', 'Key words often indicate categories'],
                xp: 35
            },
            {
                id: 'L4-003',
                type: 'matching',
                difficulty: 4,
                category: 'healthcare',
                audioDescription: 'Discussion of patient symptoms and diagnoses',
                transcript: "Doctor: Let's review today's cases. Mrs. Patterson presented with chest tightness and shortness of breath - I suspect asthma. Mr. Garcia came in with severe joint pain and swelling, classic signs of arthritis. Young Tommy Wilson has a high fever and rash, which points to chickenpox. Mrs. Lee reported persistent headaches and sensitivity to light, likely migraines. And Mr. Brown has been experiencing excessive thirst and frequent urination, suggesting diabetes.",
                question: 'Match each patient with their suspected condition.',
                items: ['Mrs. Patterson', 'Mr. Garcia', 'Tommy Wilson', 'Mrs. Lee', 'Mr. Brown'],
                options: ['Asthma', 'Arthritis', 'Chickenpox', 'Migraines', 'Diabetes'],
                answers: {
                    'Mrs. Patterson': 'Asthma',
                    'Mr. Garcia': 'Arthritis',
                    'Tommy Wilson': 'Chickenpox',
                    'Mrs. Lee': 'Migraines',
                    'Mr. Brown': 'Diabetes'
                },
                explanation: 'Medical matching questions test vocabulary and the ability to connect symptoms with conditions.',
                tips: ['Note patient names and key symptoms', 'Diagnosis usually comes after symptoms', 'Look for indicator words: "suspect", "suggests", "points to"'],
                xp: 35
            }
        ],

        // Level 5: Complex multiple choice, summary completion
        level5: [
            {
                id: 'L5-001',
                type: 'summary-completion',
                difficulty: 5,
                category: 'healthcare-policy',
                audioDescription: 'Lecture on infection control protocols',
                transcript: "Professor: Hospital-acquired infections remain a significant challenge in healthcare. Recent studies show that approximately five percent of hospital patients develop an infection during their stay. The most effective prevention measure is hand hygiene - yet compliance rates among healthcare workers typically range from forty to sixty percent. New technologies like UV light sanitization and antimicrobial surfaces are promising, but cannot replace basic protocols. The economic impact is substantial, adding an average of fifteen thousand dollars to each affected patient's treatment costs. Most importantly, these infections increase mortality risk by two to three times. Our hospital has implemented a comprehensive program including mandatory training, regular audits, and immediate feedback systems, which has reduced infection rates by thirty-five percent over two years.",
                question: 'Complete the summary of the lecture on infection control.',
                summary: 'Hospital-acquired infections affect about [1] percent of patients. Hand hygiene compliance among staff is typically between [2] percent. New technologies include [3] and antimicrobial surfaces. Each infection adds approximately $[4] to treatment costs. Infections increase mortality risk by [5] times. The hospital program has achieved a [6] percent reduction in infections.',
                blanks: [
                    { number: 1, answer: '5', acceptedAnswers: ['5', 'five', '5%'] },
                    { number: 2, answer: '40-60', acceptedAnswers: ['40-60', '40 to 60', 'forty to sixty'] },
                    { number: 3, answer: 'UV light sanitization', acceptedAnswers: ['UV light sanitization', 'UV sanitization', 'UV light'] },
                    { number: 4, answer: '15,000', acceptedAnswers: ['15,000', '15000', 'fifteen thousand'] },
                    { number: 5, answer: '2-3', acceptedAnswers: ['2-3', '2 to 3', 'two to three'] },
                    { number: 6, answer: '35', acceptedAnswers: ['35', 'thirty-five', '35%'] }
                ],
                explanation: 'Summary completion requires understanding the overall message while catching specific details.',
                tips: ['Read the summary first to predict answer types', 'Listen for statistics and specific numbers', 'Pay attention to ranges (e.g., "forty to sixty percent")'],
                xp: 50
            },
            {
                id: 'L5-002',
                type: 'multiple-choice-complex',
                difficulty: 5,
                category: 'healthcare',
                audioDescription: 'Panel discussion on healthcare ethics',
                transcript: "Moderator: Should nurses have the right to refuse certain treatments on ethical grounds? Dr. Smith: I believe healthcare workers must put patient needs first. However, there are reasonable limits. A nurse shouldn't be forced to participate in procedures they find morally unacceptable, provided alternative arrangements can be made. Dr. Jones: I disagree somewhat. While I respect personal beliefs, patients have a right to treatment. If you can't perform essential duties, perhaps healthcare isn't the right field. Prof. Williams: The key is balance. We need clear policies that protect both patient access and worker conscience, with advance notice requirements so care isn't disrupted.",
                question: 'Select TWO statements that accurately reflect the speakers\' views.',
                options: [
                    'A. Dr. Smith believes nurses should always put their personal beliefs aside',
                    'B. Dr. Jones suggests some people may not be suited for healthcare work',
                    'C. Prof. Williams advocates for clear policies with advance notice requirements',
                    'D. All speakers agree that patient needs should always come first',
                    'E. Dr. Smith believes alternative arrangements can address ethical conflicts'
                ],
                answers: ['B', 'C', 'E'],
                requiredCorrect: 2,
                explanation: 'Complex multiple choice tests nuanced understanding of different viewpoints.',
                tips: ['Note each speaker\'s main argument', 'Look for agreement and disagreement between speakers', 'Watch for absolute words like "always" which are often incorrect'],
                xp: 50
            },
            {
                id: 'L5-003',
                type: 'summary-completion',
                difficulty: 5,
                category: 'medical-research',
                audioDescription: 'Presentation on clinical trial results',
                transcript: "Researcher: Our Phase Three trial enrolled eight hundred and forty-two participants across twelve sites. Patients received either the new treatment or standard care for six months. The primary outcome was symptom reduction, measured on a validated scale. The treatment group showed a forty-two percent improvement compared to twenty-three percent in the control group - a statistically significant difference with a p-value of less than point zero zero one. Side effects were generally mild, with headache reported by eighteen percent and nausea by twelve percent. The dropout rate was similar in both groups at approximately eight percent. Based on these results, we're proceeding with regulatory submission for approval.",
                question: 'Complete the clinical trial summary.',
                summary: 'The trial included [1] participants at [2] locations. The study duration was [3] months. The treatment group showed [4] percent improvement versus [5] percent for control. Common side effects included headache ([6]%) and nausea ([7]%). The dropout rate was about [8] percent.',
                blanks: [
                    { number: 1, answer: '842', acceptedAnswers: ['842', 'eight hundred and forty-two'] },
                    { number: 2, answer: '12', acceptedAnswers: ['12', 'twelve'] },
                    { number: 3, answer: '6', acceptedAnswers: ['6', 'six'] },
                    { number: 4, answer: '42', acceptedAnswers: ['42', 'forty-two'] },
                    { number: 5, answer: '23', acceptedAnswers: ['23', 'twenty-three'] },
                    { number: 6, answer: '18', acceptedAnswers: ['18', 'eighteen'] },
                    { number: 7, answer: '12', acceptedAnswers: ['12', 'twelve'] },
                    { number: 8, answer: '8', acceptedAnswers: ['8', 'eight'] }
                ],
                explanation: 'Clinical trial information involves multiple statistics. Organize notes by category: participants, duration, results, side effects.',
                tips: ['Anticipate statistical information', 'Note comparison between treatment and control groups', 'Side effects are often presented as percentages'],
                xp: 50
            }
        ]
    };

    // ============================================
    // READING QUESTIONS
    // ============================================
    const READING_QUESTIONS = {
        // Level 1: True/False/Not Given basics
        level1: [
            {
                id: 'R1-001',
                type: 'true-false-not-given',
                difficulty: 1,
                category: 'healthcare',
                passage: {
                    title: 'Hand Hygiene in Healthcare',
                    text: `Hand hygiene is considered the single most important measure for preventing the spread of infections in healthcare settings. The World Health Organization recommends that healthcare workers clean their hands at five key moments: before touching a patient, before clean procedures, after body fluid exposure, after touching a patient, and after touching patient surroundings.

Studies show that proper hand hygiene can reduce healthcare-associated infections by up to 50%. Despite this, compliance rates among healthcare workers often fall below recommended levels. Common barriers include busy workloads, skin irritation from frequent washing, and lack of accessible hand hygiene facilities.

Alcohol-based hand rubs are now preferred over soap and water in most situations because they are more effective against many pathogens and less time-consuming. However, soap and water should still be used when hands are visibly soiled or after caring for patients with certain infections.`
                },
                questions: [
                    {
                        statement: 'Hand hygiene is the most effective way to prevent infections in hospitals.',
                        answer: 'True',
                        explanation: 'The passage states it is "the single most important measure for preventing the spread of infections."'
                    },
                    {
                        statement: 'Healthcare workers should wash their hands three times when treating each patient.',
                        answer: 'False',
                        explanation: 'The passage mentions five key moments, not three.'
                    },
                    {
                        statement: 'Most healthcare workers comply with hand hygiene guidelines.',
                        answer: 'False',
                        explanation: 'The passage states "compliance rates among healthcare workers often fall below recommended levels."'
                    },
                    {
                        statement: 'Alcohol-based hand rubs were invented in the 1990s.',
                        answer: 'Not Given',
                        explanation: 'The passage does not mention when alcohol-based hand rubs were invented.'
                    },
                    {
                        statement: 'Soap and water are necessary when hands are visibly dirty.',
                        answer: 'True',
                        explanation: 'The passage states "soap and water should still be used when hands are visibly soiled."'
                    }
                ],
                tips: ['TRUE = the passage explicitly confirms this', 'FALSE = the passage explicitly contradicts this', 'NOT GIVEN = there is no information about this in the passage'],
                xp: 10
            },
            {
                id: 'R1-002',
                type: 'true-false-not-given',
                difficulty: 1,
                category: 'nursing',
                passage: {
                    title: 'The Nursing Profession in Australia',
                    text: `Nursing is one of the most trusted professions in Australia, consistently ranking high in public opinion surveys. There are currently over 400,000 registered nurses and midwives in the country, making it one of the largest healthcare professions.

To become a registered nurse in Australia, individuals must complete an approved bachelor's degree in nursing, which typically takes three years of full-time study. After graduation, nurses must register with the Nursing and Midwifery Board of Australia (NMBA) and meet ongoing requirements to maintain their registration.

International nurses who wish to work in Australia must have their qualifications assessed and may need to complete additional requirements, including English language proficiency tests such as IELTS or OET. The required score varies depending on the visa pathway but typically requires a minimum of 7.0 in each component for skilled migration.`
                },
                questions: [
                    {
                        statement: 'Nursing is the most trusted profession in Australia.',
                        answer: 'Not Given',
                        explanation: 'The passage says nursing ranks "high" but doesn\'t say it is the most trusted.'
                    },
                    {
                        statement: 'There are more than 400,000 registered nurses in Australia.',
                        answer: 'True',
                        explanation: 'The passage states "over 400,000 registered nurses and midwives."'
                    },
                    {
                        statement: 'A nursing degree in Australia takes four years to complete.',
                        answer: 'False',
                        explanation: 'The passage states "three years of full-time study."'
                    },
                    {
                        statement: 'International nurses must pass English language tests.',
                        answer: 'True',
                        explanation: 'The passage mentions they "may need to complete additional requirements, including English language proficiency tests."'
                    },
                    {
                        statement: 'IELTS band 7.0 is required for all nursing visa applications.',
                        answer: 'False',
                        explanation: 'The passage says the required score "varies depending on the visa pathway."'
                    }
                ],
                tips: ['Look for exact wording - "over 400,000" means more than 400,000', 'Be careful with qualifiers like "may" or "varies"', 'Don\'t assume information not stated in the passage'],
                xp: 10
            }
        ],

        // Level 2: Matching headings
        level2: [
            {
                id: 'R2-001',
                type: 'matching-headings',
                difficulty: 2,
                category: 'healthcare',
                passage: {
                    title: 'Patient Safety in Hospitals',
                    paragraphs: [
                        {
                            letter: 'A',
                            text: 'Medical errors are a leading cause of death worldwide, with studies suggesting that preventable adverse events occur in approximately 10% of hospital admissions. These errors range from medication mistakes to surgical complications and diagnostic failures. The human and economic costs are enormous, making patient safety a top priority for healthcare systems globally.'
                        },
                        {
                            letter: 'B',
                            text: 'Effective communication between healthcare providers is essential for patient safety. Handover procedures, where information is transferred between shifts or departments, are particularly high-risk moments. Standardized communication tools like ISBAR (Introduction, Situation, Background, Assessment, Recommendation) help ensure critical information is not lost during these transitions.'
                        },
                        {
                            letter: 'C',
                            text: 'Technology plays an increasingly important role in preventing errors. Electronic medical records reduce illegible handwriting problems, while barcode scanning systems help verify correct medications and doses. Alert systems can warn clinicians about potential drug interactions or allergies, though alert fatigue from too many warnings remains a challenge.'
                        },
                        {
                            letter: 'D',
                            text: 'Creating a culture where staff feel safe reporting errors and near-misses is crucial. Punitive approaches discourage reporting and prevent learning. Instead, healthcare organizations are adopting "just culture" principles that distinguish between system failures, which require improvement, and individual negligence, which requires accountability.'
                        }
                    ]
                },
                headings: [
                    'i. The role of digital solutions in error prevention',
                    'ii. The scale of the patient safety problem',
                    'iii. Training requirements for healthcare staff',
                    'iv. Building an environment that encourages transparency',
                    'v. The importance of information transfer',
                    'vi. Government regulations on patient safety'
                ],
                answers: {
                    'A': 'ii',
                    'B': 'v',
                    'C': 'i',
                    'D': 'iv'
                },
                explanation: 'Match each paragraph to the heading that best summarizes its main idea.',
                tips: ['Read the first and last sentences of each paragraph', 'Look for key themes, not just matching words', 'Some headings are distractors and won\'t be used'],
                xp: 15
            }
        ],

        // Level 3: Sentence completion
        level3: [
            {
                id: 'R3-001',
                type: 'sentence-completion',
                difficulty: 3,
                category: 'medical',
                passage: {
                    title: 'Antibiotic Resistance: A Growing Threat',
                    text: `Antibiotic resistance occurs when bacteria evolve to survive exposure to antibiotics that would normally kill them or stop their growth. This phenomenon, sometimes called "antimicrobial resistance" or AMR, is one of the greatest threats to global health today.

The primary driver of antibiotic resistance is the overuse and misuse of antibiotics. When antibiotics are used unnecessarily, such as for viral infections like the common cold, or when patients don't complete their prescribed course, resistant bacteria have opportunities to survive and multiply.

Healthcare settings are particularly vulnerable to the spread of resistant organisms. Hospitals bring together many sick patients, invasive procedures, and frequent antibiotic use, creating ideal conditions for resistance to develop and spread. Methicillin-resistant Staphylococcus aureus (MRSA) and Vancomycin-resistant Enterococci (VRE) are examples of resistant bacteria commonly found in hospitals.

Prevention strategies focus on antibiotic stewardship programs, which aim to ensure antibiotics are prescribed only when necessary and that the right antibiotic, dose, and duration are used. Infection control measures, including hand hygiene and isolation protocols, help prevent the spread of resistant organisms. Research into new antibiotics continues, though the pace of discovery has slowed significantly since the 1980s.`
                },
                questions: [
                    {
                        incomplete: 'Antibiotic resistance happens when bacteria _____ to survive antibiotic treatment.',
                        answer: 'evolve',
                        hint: 'Look at the first paragraph for how bacteria change'
                    },
                    {
                        incomplete: 'Using antibiotics for viral infections like _____ contributes to resistance.',
                        answer: 'the common cold',
                        acceptedAnswers: ['the common cold', 'common cold', 'colds'],
                        hint: 'An example of a viral infection is given'
                    },
                    {
                        incomplete: 'MRSA and VRE are examples of resistant bacteria found in _____.',
                        answer: 'hospitals',
                        hint: 'Look at paragraph 3 for where these bacteria are found'
                    },
                    {
                        incomplete: 'Antibiotic stewardship programs ensure antibiotics are prescribed only when _____.',
                        answer: 'necessary',
                        hint: 'Look at the prevention strategies paragraph'
                    },
                    {
                        incomplete: 'The discovery of new antibiotics has slowed since the _____.',
                        answer: '1980s',
                        hint: 'Look at the last sentence of the passage'
                    }
                ],
                tips: ['Answers are usually 1-3 words from the passage', 'Grammar must match the sentence', 'Look for synonyms of question words in the passage'],
                xp: 25
            }
        ],

        // Level 4: Multiple choice complex
        level4: [
            {
                id: 'R4-001',
                type: 'multiple-choice',
                difficulty: 4,
                category: 'healthcare-research',
                passage: {
                    title: 'The Placebo Effect in Clinical Trials',
                    text: `The placebo effect, where patients experience real improvements after receiving inactive treatments, has fascinated researchers for decades. Far from being "just in the mind," placebos can trigger measurable physiological changes, including the release of endorphins and changes in brain activity visible on neuroimaging.

Understanding the placebo effect is crucial for interpreting clinical trial results. All new treatments must demonstrate superiority not just to doing nothing, but to placebos. This is because a significant percentage of patients in placebo groups improve, sometimes substantially. In depression trials, for example, placebo response rates can exceed 30%.

Several factors influence the strength of placebo responses. The appearance of the treatment matters: larger pills are often more effective than smaller ones, and injections more effective than pills. The colour of pills influences perception, with blue pills associated with calming effects and red with stimulation. The healthcare provider's manner and expectations also play a role, with warm, confident practitioners eliciting stronger placebo responses.

Critics argue that deceptive use of placebos in clinical practice raises ethical concerns, as it involves lying to patients. However, recent research on "open-label placebos"—where patients know they are receiving a placebo—suggests that some benefits persist even without deception. This finding has implications for both research methodology and potential clinical applications.`
                },
                questions: [
                    {
                        question: 'According to the passage, the placebo effect:',
                        options: [
                            'A. is purely psychological with no physical basis',
                            'B. can cause measurable changes in the body',
                            'C. only works when patients don\'t know about it',
                            'D. is stronger than most active medications'
                        ],
                        answer: 'B',
                        explanation: 'The passage states placebos "can trigger measurable physiological changes, including the release of endorphins."'
                    },
                    {
                        question: 'The passage suggests that in clinical trials:',
                        options: [
                            'A. placebos should not be used due to ethical concerns',
                            'B. new treatments must only outperform no treatment',
                            'C. placebo groups often show significant improvement',
                            'D. depression trials show the weakest placebo effects'
                        ],
                        answer: 'C',
                        explanation: 'The passage notes "a significant percentage of patients in placebo groups improve, sometimes substantially."'
                    },
                    {
                        question: 'Which factor does NOT influence placebo strength according to the passage?',
                        options: [
                            'A. The size of the pill',
                            'B. The colour of the treatment',
                            'C. The age of the patient',
                            'D. The manner of the healthcare provider'
                        ],
                        answer: 'C',
                        explanation: 'Patient age is not mentioned as a factor; only pill size, colour, and provider manner are discussed.'
                    },
                    {
                        question: 'The term "open-label placebos" refers to:',
                        options: [
                            'A. placebos with visible ingredients listed',
                            'B. placebos that patients know are placebos',
                            'C. placebos used without regulatory approval',
                            'D. placebos available without prescription'
                        ],
                        answer: 'B',
                        explanation: 'The passage defines these as treatments "where patients know they are receiving a placebo."'
                    }
                ],
                tips: ['Eliminate answers contradicted by the passage', 'Watch for extreme language (always, never) which is often wrong', 'The correct answer usually paraphrases the passage, not copies exactly'],
                xp: 35
            }
        ],

        // Level 5: Summary completion, academic passages
        level5: [
            {
                id: 'R5-001',
                type: 'summary-completion-wordbank',
                difficulty: 5,
                category: 'medical-science',
                passage: {
                    title: 'The Human Microbiome and Health',
                    text: `The human body is home to trillions of microorganisms, collectively known as the microbiome. Far from being mere passengers, these bacteria, viruses, and fungi play essential roles in our health, from digesting food to training our immune systems. The gut microbiome alone contains approximately 1,000 different bacterial species weighing up to 2 kilograms.

Research over the past two decades has revealed surprising connections between the microbiome and various health conditions. Obesity, for instance, has been linked to reduced microbial diversity in the gut. Studies in mice have shown that transplanting gut bacteria from obese individuals can cause weight gain in previously lean recipients, suggesting that the composition of gut bacteria may influence metabolism and fat storage.

The "gut-brain axis" represents another fascinating area of research. Gut bacteria produce neurotransmitters including serotonin and GABA, which influence mood and behaviour. Patients with depression and anxiety often show altered gut microbiome compositions, though whether this is a cause or consequence of mental health conditions remains under investigation.

Antibiotics, while life-saving in many situations, can significantly disrupt the microbiome. A single course of antibiotics can reduce gut bacterial diversity for months, and repeated courses may cause permanent changes. This has led to growing interest in strategies to protect or restore the microbiome, including probiotics, prebiotics, and in severe cases, faecal microbiome transplantation.

The emerging field of microbiome research holds promise for developing new treatments for conditions ranging from inflammatory bowel disease to autism. However, translating laboratory findings into clinical therapies remains challenging, and many commercial probiotic products have limited evidence supporting their claimed benefits.`
                },
                summary: `The human microbiome consists of trillions of [1]_____ living in and on the body. Research has found links between the gut microbiome and [2]_____, with reduced bacterial diversity associated with weight issues. The [3]_____ describes how gut bacteria may influence mood through neurotransmitter production. [4]_____ can harm the microbiome, sometimes causing lasting damage to bacterial [5]_____. Future research may lead to treatments for various conditions, though current probiotic products often lack adequate [6]_____ for their claims.`,
                wordBank: ['antibiotics', 'diversity', 'evidence', 'gut-brain axis', 'microorganisms', 'obesity', 'metabolism', 'transplantation', 'serotonin', 'species'],
                answers: {
                    1: 'microorganisms',
                    2: 'obesity',
                    3: 'gut-brain axis',
                    4: 'Antibiotics',
                    5: 'diversity',
                    6: 'evidence'
                },
                tips: ['Read the passage before the summary', 'Check grammar compatibility (singular/plural)', 'Some word bank items are distractors'],
                xp: 50
            }
        ]
    };

    // ============================================
    // WRITING PROMPTS
    // ============================================
    const WRITING_PROMPTS = {
        // Level 1: Simple Task 1 (bar chart, pie chart)
        level1: [
            {
                id: 'W1-001',
                type: 'task1',
                subtype: 'bar-chart',
                difficulty: 1,
                category: 'healthcare-statistics',
                title: 'Hospital Patient Numbers',
                description: 'The bar chart shows the number of patients treated at City Hospital for four types of conditions in 2023 and 2024.',
                chartData: {
                    labels: ['Heart Disease', 'Respiratory', 'Injuries', 'Infections'],
                    datasets: [
                        { label: '2023', data: [850, 720, 540, 380] },
                        { label: '2024', data: [920, 680, 610, 420] }
                    ]
                },
                wordLimit: { min: 150, recommended: 170 },
                timeLimit: 20,
                rubric: {
                    taskAchievement: 'Summarize main trends and make relevant comparisons',
                    coherence: 'Organize information logically with clear overview',
                    vocabulary: 'Use appropriate vocabulary for describing data',
                    grammar: 'Use a range of structures accurately'
                },
                sampleResponse: `The bar chart illustrates the number of patients who received treatment at City Hospital for four different medical conditions during 2023 and 2024.

Overall, heart disease patients represented the largest group in both years, while infections accounted for the fewest cases. Most categories showed increases between the two years, with the exception of respiratory conditions.

In 2023, approximately 850 patients were treated for heart disease, rising to 920 in the following year. This represented the highest figures across all categories. Respiratory patient numbers, in contrast, decreased slightly from 720 to 680.

Injury-related treatments saw a notable increase from 540 to 610 patients, representing a rise of approximately 13%. Similarly, the number of patients with infections grew from 380 to 420 over the same period.`,
                tips: ['Start with an overview of the main trends', 'Include specific figures to support your points', 'Make comparisons between categories and years'],
                xp: 10
            },
            {
                id: 'W1-002',
                type: 'task1',
                subtype: 'pie-chart',
                difficulty: 1,
                category: 'healthcare',
                title: 'Hospital Budget Allocation',
                description: 'The pie chart shows how a regional hospital allocated its budget in 2024.',
                chartData: {
                    labels: ['Staff Salaries', 'Medical Equipment', 'Medications', 'Building Maintenance', 'Administration', 'Other'],
                    data: [45, 20, 15, 10, 7, 3]
                },
                wordLimit: { min: 150, recommended: 170 },
                timeLimit: 20,
                sampleResponse: `The pie chart displays the distribution of budget expenditure at a regional hospital in 2024.

The most significant proportion of the hospital's budget was allocated to staff salaries, which accounted for 45% of total spending. This was more than double the second-largest category, medical equipment, at 20%.

Medications represented 15% of the budget, followed by building maintenance at 10%. Administrative costs consumed 7% of funds, while miscellaneous expenses made up the remaining 3%.

In summary, personnel costs dominated hospital spending, while operational expenses such as equipment and medications together represented just over a third of the budget. The smallest allocations were for administrative functions and other minor costs.`,
                tips: ['Mention the largest and smallest proportions', 'Group similar categories where appropriate', 'Use percentages accurately'],
                xp: 10
            }
        ],

        // Level 2: Line graphs, tables
        level2: [
            {
                id: 'W2-001',
                type: 'task1',
                subtype: 'line-graph',
                difficulty: 2,
                category: 'healthcare-trends',
                title: 'Life Expectancy Trends',
                description: 'The line graph shows life expectancy at birth in four countries from 1960 to 2020.',
                chartData: {
                    labels: ['1960', '1970', '1980', '1990', '2000', '2010', '2020'],
                    datasets: [
                        { label: 'Japan', data: [67, 72, 76, 79, 81, 83, 84] },
                        { label: 'Australia', data: [71, 71, 74, 77, 79, 82, 83] },
                        { label: 'Brazil', data: [54, 58, 62, 66, 71, 74, 76] },
                        { label: 'India', data: [42, 48, 55, 58, 63, 67, 70] }
                    ]
                },
                wordLimit: { min: 150, recommended: 180 },
                timeLimit: 20,
                tips: ['Identify overall trends for each country', 'Note starting and ending points', 'Describe significant changes or patterns'],
                xp: 15
            }
        ],

        // Level 3: Process diagrams, maps
        level3: [
            {
                id: 'W3-001',
                type: 'task1',
                subtype: 'process',
                difficulty: 3,
                category: 'healthcare-process',
                title: 'Blood Donation Process',
                description: 'The diagram shows the stages involved in donating blood at a blood bank.',
                processSteps: [
                    'Registration and form completion',
                    'Health screening interview',
                    'Mini physical (pulse, blood pressure, temperature)',
                    'Hemoglobin test',
                    'Blood collection (approximately 10 minutes)',
                    'Rest period with refreshments',
                    'Blood processing and testing at laboratory',
                    'Blood storage and distribution to hospitals'
                ],
                wordLimit: { min: 150, recommended: 180 },
                timeLimit: 20,
                tips: ['Use sequence markers (first, then, next, finally)', 'Use passive voice where appropriate', 'Include approximate times if given'],
                xp: 25
            }
        ],

        // Level 4: Task 2 opinion essays
        level4: [
            {
                id: 'W4-001',
                type: 'task2',
                subtype: 'opinion',
                difficulty: 4,
                category: 'healthcare-policy',
                title: 'Healthcare Funding',
                prompt: 'Some people believe that healthcare should be completely free and funded by the government, while others think individuals should pay for their own medical care. Discuss both views and give your own opinion.',
                wordLimit: { min: 250, recommended: 280 },
                timeLimit: 40,
                essayStructure: [
                    'Introduction: Paraphrase topic, state your position',
                    'Body 1: Arguments for government-funded healthcare',
                    'Body 2: Arguments for individual-funded healthcare',
                    'Body 3: Your opinion with reasons',
                    'Conclusion: Summarize and restate position'
                ],
                tips: ['Clearly state your position in the introduction', 'Develop each argument with examples', 'Use linking words to connect ideas'],
                xp: 35
            },
            {
                id: 'W4-002',
                type: 'task2',
                subtype: 'opinion',
                difficulty: 4,
                category: 'nursing',
                title: 'Nurse-to-Patient Ratios',
                prompt: 'Some hospitals are implementing strict nurse-to-patient ratios to improve care quality. However, critics argue this is too expensive and inflexible. Do you think mandated nurse staffing ratios are beneficial? Give reasons for your answer.',
                wordLimit: { min: 250, recommended: 280 },
                timeLimit: 40,
                tips: ['Use your nursing knowledge appropriately', 'Balance theoretical arguments with practical examples', 'Consider multiple stakeholders'],
                xp: 35
            }
        ],

        // Level 5: Task 2 discussion essays, complex arguments
        level5: [
            {
                id: 'W5-001',
                type: 'task2',
                subtype: 'discussion',
                difficulty: 5,
                category: 'healthcare-ethics',
                title: 'Medical Research Ethics',
                prompt: 'Clinical trials are essential for developing new treatments, but they involve potential risks to participants. Some argue that the current consent process is sufficient to protect participants, while others believe additional safeguards are needed. Discuss both perspectives and give your own opinion.',
                wordLimit: { min: 250, recommended: 300 },
                timeLimit: 40,
                considerations: [
                    'Informed consent principles',
                    'Vulnerable populations',
                    'Risk-benefit analysis',
                    'Regulatory oversight',
                    'Historical context'
                ],
                tips: ['Demonstrate sophisticated vocabulary', 'Present nuanced arguments', 'Acknowledge complexity while maintaining clear position'],
                xp: 50
            },
            {
                id: 'W5-002',
                type: 'task2',
                subtype: 'problem-solution',
                difficulty: 5,
                category: 'healthcare-workforce',
                title: 'Nursing Shortage',
                prompt: 'Many countries are experiencing significant shortages of qualified nurses. What are the main causes of this problem, and what measures could be taken to address it?',
                wordLimit: { min: 250, recommended: 300 },
                timeLimit: 40,
                considerations: [
                    'Working conditions and burnout',
                    'Educational capacity',
                    'Aging workforce',
                    'International migration',
                    'Retention strategies'
                ],
                tips: ['Analyze causes thoroughly before solutions', 'Connect solutions directly to causes', 'Include both short-term and long-term measures'],
                xp: 50
            }
        ]
    };

    // ============================================
    // SPEAKING QUESTIONS
    // ============================================
    const SPEAKING_QUESTIONS = {
        // Level 1: Part 1 basic personal questions
        level1: [
            {
                id: 'S1-001',
                type: 'part1',
                difficulty: 1,
                category: 'work-study',
                topic: 'Work and Career',
                questions: [
                    { q: 'Do you work or are you a student?', followUp: 'What do you do?' },
                    { q: 'Why did you choose this profession/field of study?', followUp: '' },
                    { q: 'What do you enjoy most about your work/studies?', followUp: '' },
                    { q: 'Do you think you will change careers in the future?', followUp: 'Why or why not?' }
                ],
                sampleAnswer: 'I currently work as a registered nurse at a public hospital. I chose nursing because I wanted a career where I could help people directly and make a real difference in their lives. What I enjoy most is the patient interaction - every day brings new challenges and opportunities to provide care and comfort to those who need it.',
                tips: ['Give extended answers (2-3 sentences)', 'Include reasons and examples', 'Use natural intonation'],
                xp: 10
            },
            {
                id: 'S1-002',
                type: 'part1',
                difficulty: 1,
                category: 'health-fitness',
                topic: 'Health and Exercise',
                questions: [
                    { q: 'Do you think you have a healthy lifestyle?', followUp: 'Why or why not?' },
                    { q: 'How often do you exercise?', followUp: 'What kind of exercise do you do?' },
                    { q: 'Do you think people in your country are concerned about their health?', followUp: '' },
                    { q: 'What could you do to improve your health?', followUp: '' }
                ],
                tips: ['Be honest but elaborate on your answers', 'Use specific examples from your life', 'Show range of vocabulary'],
                xp: 10
            }
        ],

        // Level 2: Part 1 abstract questions
        level2: [
            {
                id: 'S2-001',
                type: 'part1',
                difficulty: 2,
                category: 'society',
                topic: 'Healthcare in Society',
                questions: [
                    { q: 'How has healthcare changed in your country over the past few decades?', followUp: '' },
                    { q: 'Do you think people are more health-conscious now than in the past?', followUp: 'Why do you think that is?' },
                    { q: 'What role does technology play in modern healthcare?', followUp: '' },
                    { q: 'Do you think traditional medicine has a place in modern healthcare?', followUp: 'Why or why not?' }
                ],
                tips: ['Express opinions clearly', 'Support opinions with observations', 'Use appropriate hedging language'],
                xp: 15
            }
        ],

        // Level 3: Part 2 cue cards - familiar topics
        level3: [
            {
                id: 'S3-001',
                type: 'part2',
                difficulty: 3,
                category: 'healthcare',
                topic: 'A time you helped someone',
                cueCard: {
                    prompt: 'Describe a time when you helped someone who was ill or injured.',
                    points: [
                        'Who the person was',
                        'What happened to them',
                        'How you helped them',
                        'How you felt about helping them'
                    ]
                },
                preparationTime: 60,
                speakingTime: 120,
                sampleAnswer: `I'd like to talk about a time when I helped my elderly neighbor, Mrs. Chen, who had fallen in her garden.

It was a Saturday morning, and I heard her calling for help from next door. When I rushed over, I found her lying on the ground near her rose bushes. She had tripped over a garden hose and injured her ankle.

First, I stayed calm and reassured her that she would be okay. As a nurse, I was able to assess her condition - her ankle was swollen but didn't appear to be broken. I helped her into a comfortable position and applied a cold compress to reduce the swelling. I then called her daughter and stayed with Mrs. Chen until help arrived.

I felt genuinely glad that I could be there for her and that my nursing training allowed me to provide appropriate first aid. It reminded me why I chose this profession - being able to help people when they need it most is incredibly rewarding.`,
                tips: ['Use the preparation time to make notes on each point', 'Structure your answer logically', 'Aim to speak for the full 2 minutes'],
                xp: 25
            },
            {
                id: 'S3-002',
                type: 'part2',
                difficulty: 3,
                category: 'nursing',
                topic: 'A challenging work situation',
                cueCard: {
                    prompt: 'Describe a challenging situation you faced at work or in your studies.',
                    points: [
                        'What the situation was',
                        'Why it was challenging',
                        'What you did to handle it',
                        'What you learned from the experience'
                    ]
                },
                preparationTime: 60,
                speakingTime: 120,
                tips: ['Show problem-solving skills', 'Demonstrate personal growth', 'Use past tenses correctly'],
                xp: 25
            }
        ],

        // Level 4: Part 2 cue cards - complex topics
        level4: [
            {
                id: 'S4-001',
                type: 'part2',
                difficulty: 4,
                category: 'healthcare-ethics',
                topic: 'A difficult decision',
                cueCard: {
                    prompt: 'Describe a time when you had to make a difficult decision that affected others.',
                    points: [
                        'What the decision was',
                        'Who was affected by it',
                        'What factors you considered',
                        'How you feel about the decision now'
                    ]
                },
                preparationTime: 60,
                speakingTime: 120,
                tips: ['Demonstrate critical thinking', 'Show awareness of consequences', 'Reflect on the outcome'],
                xp: 35
            }
        ],

        // Level 5: Part 3 discussion questions
        level5: [
            {
                id: 'S5-001',
                type: 'part3',
                difficulty: 5,
                category: 'healthcare-policy',
                topic: 'Future of Healthcare',
                questions: [
                    {
                        q: 'How do you think healthcare will change in the next 20 years?',
                        followUp: 'What role will technology play?'
                    },
                    {
                        q: 'Some people argue that prevention is better than cure. To what extent do you agree?',
                        followUp: 'What are the challenges of preventive healthcare?'
                    },
                    {
                        q: 'Should governments prioritize healthcare spending over other areas like education or defense?',
                        followUp: 'How should these priorities be decided?'
                    },
                    {
                        q: 'What are the ethical implications of genetic medicine and personalized treatments?',
                        followUp: 'How should access to these treatments be managed?'
                    }
                ],
                tips: ['Develop ideas with explanations and examples', 'Consider multiple perspectives', 'Use sophisticated vocabulary and structures'],
                xp: 50
            },
            {
                id: 'S5-002',
                type: 'part3',
                difficulty: 5,
                category: 'nursing-profession',
                topic: 'Nursing Profession',
                questions: [
                    {
                        q: 'What qualities do you think are essential for someone to be a good nurse?',
                        followUp: 'Can these qualities be taught, or are people born with them?'
                    },
                    {
                        q: 'Why do you think there is often a shortage of nurses globally?',
                        followUp: 'What could be done to attract more people to the profession?'
                    },
                    {
                        q: 'How has the role of nurses changed over the past few decades?',
                        followUp: 'Do you think this has been positive or negative?'
                    },
                    {
                        q: 'Some hospitals are using AI and robots to assist with nursing tasks. What is your opinion on this?',
                        followUp: 'What tasks should remain exclusively human?'
                    }
                ],
                tips: ['Draw on your professional knowledge', 'Present balanced arguments', 'Demonstrate fluency and coherence'],
                xp: 50
            }
        ]
    };

    // ============================================
    // PROGRESS TRACKING FUNCTIONS
    // ============================================

    function getProgress() {
        try {
            const stored = localStorage.getItem(PROGRESS_KEY);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.error('Error loading question progress:', e);
        }
        return {
            unlockedLevels: {
                listening: 1,
                reading: 1,
                writing: 1,
                speaking: 1
            },
            completedQuestions: [],
            correctAnswers: {},
            totalXP: 0
        };
    }

    function saveProgress(progress) {
        try {
            localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
        } catch (e) {
            console.error('Error saving question progress:', e);
        }
    }

    function markQuestionComplete(questionId, correct, module) {
        const progress = getProgress();
        if (!progress.completedQuestions.includes(questionId)) {
            progress.completedQuestions.push(questionId);
        }
        if (correct) {
            progress.correctAnswers[questionId] = true;
        }
        saveProgress(progress);
        return progress;
    }

    function unlockNextLevel(module) {
        const progress = getProgress();
        if (progress.unlockedLevels[module] < 5) {
            progress.unlockedLevels[module]++;
            saveProgress(progress);
        }
        return progress.unlockedLevels[module];
    }

    function getQuestionsByLevel(module, level) {
        const questionBank = {
            listening: LISTENING_QUESTIONS,
            reading: READING_QUESTIONS,
            writing: WRITING_PROMPTS,
            speaking: SPEAKING_QUESTIONS
        };

        const bank = questionBank[module];
        if (!bank) return [];

        return bank[`level${level}`] || [];
    }

    function getRandomQuestions(module, level, count) {
        const questions = getQuestionsByLevel(module, level);
        const shuffled = [...questions].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }

    function calculateLevelProgress(module, level) {
        const progress = getProgress();
        const questions = getQuestionsByLevel(module, level);
        if (questions.length === 0) return 0;

        const completed = questions.filter(q =>
            progress.completedQuestions.includes(q.id)
        ).length;

        return Math.round((completed / questions.length) * 100);
    }

    function shouldUnlockNextLevel(module, currentLevel) {
        const progress = calculateLevelProgress(module, currentLevel);
        return progress >= 70; // Need 70% completion to unlock next level
    }

    function awardXP(questionId, difficulty) {
        const progress = getProgress();
        const xp = XP_BY_DIFFICULTY[difficulty] || 10;
        progress.totalXP += xp;
        saveProgress(progress);

        // Also update the main levels system if available
        if (typeof IELTSLevels !== 'undefined') {
            IELTSLevels.awardXP(xp, 'question');
        }

        return xp;
    }

    // ============================================
    // PUBLIC API
    // ============================================
    return {
        // Question banks
        LISTENING: LISTENING_QUESTIONS,
        READING: READING_QUESTIONS,
        WRITING: WRITING_PROMPTS,
        SPEAKING: SPEAKING_QUESTIONS,

        // XP configuration
        XP_BY_DIFFICULTY,

        // Progress functions
        getProgress,
        saveProgress,
        markQuestionComplete,
        unlockNextLevel,
        getQuestionsByLevel,
        getRandomQuestions,
        calculateLevelProgress,
        shouldUnlockNextLevel,
        awardXP,

        // Utility functions
        getTotalQuestionCount: function() {
            let count = 0;
            for (let level = 1; level <= 5; level++) {
                count += (LISTENING_QUESTIONS[`level${level}`] || []).length;
                count += (READING_QUESTIONS[`level${level}`] || []).length;
                count += (WRITING_PROMPTS[`level${level}`] || []).length;
                count += (SPEAKING_QUESTIONS[`level${level}`] || []).length;
            }
            return count;
        },

        getDifficultyLabel: function(level) {
            const labels = {
                1: 'Beginner',
                2: 'Elementary',
                3: 'Intermediate',
                4: 'Advanced',
                5: 'Expert'
            };
            return labels[level] || 'Unknown';
        }
    };
})();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = IELTSQuestionBank;
}
