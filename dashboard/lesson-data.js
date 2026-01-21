// Spectrum Connect Lesson Data
// All modules and lessons for the 12-week program

window.LESSON_DATA = {
    module1: {
        title: "Conversation Fundamentals",
        badge: "Week 1-2",
        lessons: [
            {
                title: "How to Start a Conversation",
                duration: "12 min",
                skill: "Conversation Starters",
                intro: "Hey {name}! Starting conversations can feel intimidating, but it's actually a learnable skill. Today we'll learn simple, proven ways to begin talking to anyone.",
                content: `
                    <h2>Why Starting Conversations Feels Hard</h2>
                    <p>Many people on the autism spectrum find starting conversations challenging because there are so many unwritten rules. The good news? These rules can be learned and practiced.</p>

                    <h2>The 3 Types of Conversation Starters</h2>

                    <h3>1. Situational Comments</h3>
                    <p>Comment on something you both can observe in your shared environment. This is the easiest and most natural way to start talking.</p>

                    <div class="example-box">
                        <div class="example-title">Examples</div>
                        <ul>
                            <li>"This coffee shop has great music playing"</li>
                            <li>"That's an interesting book - what do you think of it?"</li>
                            <li>"The weather turned out nice today"</li>
                        </ul>
                    </div>

                    <h3>2. Direct Introduction</h3>
                    <p>Simply introduce yourself. This works well in social settings like parties or networking events.</p>

                    <div class="example-box">
                        <div class="example-title">Example Dialogue</div>
                        <div class="example-dialogue">
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">You:</span> "Hi, I'm [name]. I don't think we've met before."
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker other">Them:</span> "Hey! I'm Sarah. Nice to meet you."
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">You:</span> "How do you know [host/organizer]?"
                            </div>
                        </div>
                    </div>

                    <h3>3. Question-Based Openers</h3>
                    <p>Ask a simple question - it could be practical or curiosity-based.</p>

                    <div class="tip-box">
                        <div class="tip-box-title">Pro Tip</div>
                        <p>Open-ended questions (starting with what, how, why) work better than yes/no questions because they invite longer responses.</p>
                    </div>

                    <h2>The 5-Second Rule</h2>
                    <p>When you see someone you want to talk to, approach within 5 seconds. The longer you wait, the more your anxiety builds and the more awkward it becomes. Quick action beats perfect planning.</p>

                    <div class="warning-box">
                        <div class="warning-box-title">Common Mistake</div>
                        <p>Don't overthink your opener. A simple "Hey, how's it going?" works 90% of the time. People care more about your friendly energy than your perfect words.</p>
                    </div>
                `,
                exercise: {
                    type: "text",
                    title: "Practice Your Openers",
                    subtitle: "Write out what you would say",
                    scenario: "You're at a coffee shop and notice someone reading a book you've been wanting to read.",
                    placeholder: "Write your conversation starter here...",
                    hint: "Try using a situational comment about the book"
                },
                quiz: {
                    questions: [
                        {
                            question: "What's the easiest type of conversation starter?",
                            options: ["Asking personal questions", "Situational comments", "Telling a joke", "Giving a compliment"],
                            correct: 1,
                            explanation: "Situational comments are easiest because they're based on something you both can observe, making them feel natural and low-pressure."
                        },
                        {
                            question: "Why is the 5-second rule helpful?",
                            options: ["It gives you time to plan", "It prevents anxiety from building up", "It shows confidence to others", "It's not actually helpful"],
                            correct: 1,
                            explanation: "Acting quickly prevents overthinking and anxiety buildup. The longer you wait, the harder it becomes to approach."
                        }
                    ]
                },
                reflection: [
                    "Think of a recent situation where you wanted to talk to someone but didn't. What opener could you have used?",
                    "Which type of conversation starter feels most comfortable for you?"
                ],
                takeaways: [
                    "Situational comments are the easiest way to start conversations",
                    "The 5-second rule helps prevent overthinking",
                    "A simple, friendly opener beats a perfect one that never happens"
                ]
            },
            {
                title: "The Art of Small Talk",
                duration: "15 min",
                skill: "Casual Conversation",
                intro: "Small talk gets a bad reputation, {name}, but it's actually the gateway to deeper connections. Let's learn how to make it feel natural.",
                content: `
                    <h2>Why Small Talk Matters</h2>
                    <p>Small talk isn't meaningless - it's social bonding. It establishes trust and comfort before moving to deeper topics. Think of it as the warm-up before the main event.</p>

                    <h2>The FORD Method</h2>
                    <p>When you don't know what to talk about, remember FORD - four reliable topic categories:</p>

                    <div class="example-box">
                        <div class="example-title">F.O.R.D. Topics</div>
                        <ul>
                            <li><strong>F - Family:</strong> "Do you have any siblings?" "Are you from around here?"</li>
                            <li><strong>O - Occupation:</strong> "What do you do for work?" "How did you get into that?"</li>
                            <li><strong>R - Recreation:</strong> "What do you do for fun?" "Watched anything good lately?"</li>
                            <li><strong>D - Dreams:</strong> "Any trips planned?" "What's on your bucket list?"</li>
                        </ul>
                    </div>

                    <h2>The Ping-Pong Principle</h2>
                    <p>Good conversation flows like ping-pong - back and forth. After answering a question, return serve by:</p>
                    <ol>
                        <li>Asking them the same question back</li>
                        <li>Asking a follow-up question about what they said</li>
                        <li>Sharing something related, then asking their opinion</li>
                    </ol>

                    <div class="example-box">
                        <div class="example-title">Ping-Pong in Action</div>
                        <div class="example-dialogue">
                            <div class="dialogue-line">
                                <span class="dialogue-speaker other">Them:</span> "What do you do for work?"
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">You:</span> "I work in IT, mostly helping people fix computer problems. What about you?"
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker other">Them:</span> "I'm a teacher - third grade."
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">You:</span> "Oh wow, that must take a lot of patience. What made you want to teach?"
                            </div>
                        </div>
                    </div>

                    <div class="tip-box">
                        <div class="tip-box-title">Pro Tip</div>
                        <p>If you tend to give short answers, practice the "Answer + Add" technique: answer the question, then add one related detail. "I'm from Melbourne" becomes "I'm from Melbourne - moved here about three years ago for work."</p>
                    </div>

                    <h2>Safe vs. Risky Topics</h2>
                    <p>When you first meet someone, stick to neutral topics:</p>

                    <div class="warning-box">
                        <div class="warning-box-title">Topics to Avoid Early On</div>
                        <p>Politics, religion, controversial opinions, personal finances, health problems, past relationships, or anything too negative. Save these for when you know someone better.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What does the 'R' in FORD stand for?",
                            options: ["Relationships", "Recreation", "Routine", "Religion"],
                            correct: 1,
                            explanation: "R stands for Recreation - hobbies, entertainment, what people do for fun. It's usually an easy and enjoyable topic for most people."
                        },
                        {
                            question: "What's the 'Ping-Pong Principle'?",
                            options: ["Talk fast like playing ping-pong", "Conversation should go back and forth", "Change topics rapidly", "Stand far apart while talking"],
                            correct: 1,
                            explanation: "Good conversation flows like ping-pong - you share, then they share. Both people contribute roughly equally."
                        }
                    ]
                },
                reflection: [
                    "Which FORD topic do you feel most comfortable discussing?",
                    "Do you tend to ask more questions or share more about yourself? How could you balance this better?"
                ],
                takeaways: [
                    "FORD (Family, Occupation, Recreation, Dreams) gives you reliable topics",
                    "Conversation should flow back and forth like ping-pong",
                    "Use 'Answer + Add' to give more engaging responses"
                ]
            },
            {
                title: "Asking Good Questions",
                duration: "10 min",
                skill: "Curiosity & Engagement",
                intro: "{name}, asking good questions is a superpower. People love talking about themselves, and genuine curiosity makes you instantly more likeable.",
                content: `
                    <h2>The Power of Questions</h2>
                    <p>Research shows that people who ask more questions are liked more. Questions show interest and make the other person feel valued.</p>

                    <h2>Open vs. Closed Questions</h2>

                    <div class="example-box">
                        <div class="example-title">Closed Questions (Yes/No answers)</div>
                        <ul>
                            <li>"Did you have a good weekend?"</li>
                            <li>"Do you like your job?"</li>
                            <li>"Is this your first time here?"</li>
                        </ul>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Open Questions (Invite elaboration)</div>
                        <ul>
                            <li>"What did you get up to this weekend?"</li>
                            <li>"What do you enjoy most about your work?"</li>
                            <li>"How did you discover this place?"</li>
                        </ul>
                    </div>

                    <div class="tip-box">
                        <div class="tip-box-title">The Magic Words</div>
                        <p>Questions starting with What, How, Why, and Tell me about... naturally lead to longer, more interesting answers.</p>
                    </div>

                    <h2>Follow-Up Questions</h2>
                    <p>The real magic happens with follow-up questions. They show you're actually listening and want to know more.</p>

                    <div class="example-box">
                        <div class="example-title">Follow-Up Examples</div>
                        <div class="example-dialogue">
                            <div class="dialogue-line">
                                <span class="dialogue-speaker other">Them:</span> "I went hiking this weekend."
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">You:</span> "Nice! Where did you go?"
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker other">Them:</span> "A trail about an hour north."
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">You:</span> "How was the weather up there? I've been wanting to get outdoors more."
                            </div>
                        </div>
                    </div>

                    <h2>Avoid the Interview Trap</h2>
                    <p>Asking too many questions without sharing about yourself can feel like an interrogation. Mix questions with your own contributions.</p>

                    <div class="warning-box">
                        <div class="warning-box-title">The Right Balance</div>
                        <p>Aim for roughly 50/50: share something about yourself, then ask about them. Question, share, question, share.</p>
                    </div>
                `,
                exercise: {
                    type: "text",
                    title: "Transform These Questions",
                    subtitle: "Turn closed questions into open ones",
                    scenario: "Convert 'Did you enjoy the movie?' into an open question that invites more discussion.",
                    placeholder: "Write your open-ended version here...",
                    hint: "Try starting with 'What did you think about...' or 'How did you feel when...'"
                },
                quiz: {
                    questions: [
                        {
                            question: "Which is an open question?",
                            options: ["Did you have fun?", "Was it good?", "What was the best part?", "Is this your first time?"],
                            correct: 2,
                            explanation: "'What was the best part?' invites a detailed response, while the others can be answered with just yes or no."
                        }
                    ]
                },
                reflection: [
                    "Think of someone you admire in conversation. What kinds of questions do they ask?",
                    "How might asking more questions change your next social interaction?"
                ],
                takeaways: [
                    "Open questions (what, how, why) create better conversations",
                    "Follow-up questions show genuine interest",
                    "Balance questions with sharing about yourself"
                ]
            },
            {
                title: "Active Listening Skills",
                duration: "14 min",
                skill: "Deep Listening",
                intro: "Here's a secret, {name}: the best conversationalists aren't great talkers - they're great listeners. Let's learn how to truly hear people.",
                content: `
                    <h2>What Is Active Listening?</h2>
                    <p>Active listening means fully concentrating on what someone is saying, rather than just waiting for your turn to talk. It's giving someone your complete attention.</p>

                    <h2>The HEAR Technique</h2>

                    <div class="example-box">
                        <div class="example-title">H.E.A.R.</div>
                        <ul>
                            <li><strong>H - Halt:</strong> Stop what you're doing. Put away your phone. Give full attention.</li>
                            <li><strong>E - Engage:</strong> Face them, make appropriate eye contact, lean in slightly.</li>
                            <li><strong>A - Anticipate:</strong> Be curious about what they'll say next. Stay present.</li>
                            <li><strong>R - Replay:</strong> Reflect back what you heard to confirm understanding.</li>
                        </ul>
                    </div>

                    <h2>Showing You're Listening</h2>
                    <p>Small signals let people know you're engaged:</p>
                    <ul>
                        <li><strong>Verbal cues:</strong> "Mm-hmm," "I see," "Right," "Interesting"</li>
                        <li><strong>Non-verbal cues:</strong> Nodding, maintaining eye contact, open body language</li>
                        <li><strong>Reflective statements:</strong> "So what you're saying is..." "It sounds like..."</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Eye Contact Tip</div>
                        <p>If direct eye contact feels uncomfortable, try looking at the bridge of their nose or their eyebrows. To them, it looks the same as eye contact, but feels easier for you.</p>
                    </div>

                    <h2>The Replay Technique</h2>
                    <p>Paraphrasing what someone said shows you understood and cared enough to remember:</p>

                    <div class="example-box">
                        <div class="example-title">Replay in Action</div>
                        <div class="example-dialogue">
                            <div class="dialogue-line">
                                <span class="dialogue-speaker other">Them:</span> "Work has been so stressful. My boss keeps changing the deadline and I never know if I'm doing enough."
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">You:</span> "That sounds really frustrating - not knowing where you stand because things keep shifting."
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker other">Them:</span> "Exactly! Thank you for getting it."
                            </div>
                        </div>
                    </div>

                    <div class="warning-box">
                        <div class="warning-box-title">Common Listening Mistakes</div>
                        <p>Avoid: Planning your response while they're talking, interrupting, one-upping their story, immediately giving advice, or changing the subject to yourself.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What does the 'R' in HEAR stand for?",
                            options: ["Respond quickly", "Replay what you heard", "React emotionally", "Remember everything"],
                            correct: 1,
                            explanation: "Replay means reflecting back what you heard to show understanding. 'So what you're saying is...' or 'It sounds like...'"
                        },
                        {
                            question: "If direct eye contact feels uncomfortable, you can:",
                            options: ["Look at the floor", "Look at their nose bridge or eyebrows", "Close your eyes", "Stare intensely to push through"],
                            correct: 1,
                            explanation: "Looking at someone's nose bridge or eyebrows appears the same as eye contact to them, but can feel much more comfortable for you."
                        }
                    ]
                },
                reflection: [
                    "When someone is talking to you, where does your mind usually go?",
                    "How does it feel when someone truly listens to you vs. when they seem distracted?"
                ],
                takeaways: [
                    "Active listening means full presence, not just hearing words",
                    "Use HEAR: Halt, Engage, Anticipate, Replay",
                    "Small verbal and non-verbal cues show you're engaged"
                ]
            },
            {
                title: "Reading the Room",
                duration: "12 min",
                skill: "Social Awareness",
                intro: "{name}, every conversation happens in a context. Learning to 'read the room' helps you know what topics and energy levels are appropriate.",
                content: `
                    <h2>What Does 'Reading the Room' Mean?</h2>
                    <p>It means observing the social environment and adjusting your behavior to fit. Different settings have different unwritten rules.</p>

                    <h2>Key Things to Observe</h2>

                    <h3>1. Energy Level</h3>
                    <p>Is the atmosphere loud and energetic, or quiet and calm? Match your volume and enthusiasm accordingly.</p>

                    <h3>2. Formality Level</h3>
                    <p>Work meeting vs. casual hangout require different approaches. Notice how others are dressed and speaking.</p>

                    <h3>3. Group Dynamics</h3>
                    <p>Who seems to know each other? Are people in deep conversations or open to newcomers joining?</p>

                    <div class="example-box">
                        <div class="example-title">Environment Checklist</div>
                        <ul>
                            <li>How loud is the general conversation?</li>
                            <li>Are people standing or sitting?</li>
                            <li>How close together are people?</li>
                            <li>What topics seem common?</li>
                            <li>Is there laughter or serious discussion?</li>
                        </ul>
                    </div>

                    <h2>Signs a Conversation Group is Open</h2>
                    <ul>
                        <li>People are standing in an open formation (not a closed circle)</li>
                        <li>They make eye contact with passersby</li>
                        <li>The conversation seems light, not intense</li>
                        <li>There are natural pauses you could enter</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The V Formation</div>
                        <p>When two people stand in a V shape (open angle), they're usually open to others joining. A closed circle suggests a private conversation.</p>
                    </div>

                    <div class="warning-box">
                        <div class="warning-box-title">When Not to Approach</div>
                        <p>Avoid approaching when: people are in an intense/emotional discussion, there's clear romantic tension, someone is working with headphones on, or body language shows they want privacy.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "A 'V formation' between two people usually means:",
                            options: ["They want privacy", "They're open to others joining", "They're arguing", "They don't know each other"],
                            correct: 1,
                            explanation: "When people stand in an open V shape, they're often subconsciously signaling that others are welcome to join the conversation."
                        }
                    ]
                },
                reflection: [
                    "Think of a time you misjudged a social situation. What signals might you have missed?",
                    "What environment do you feel most comfortable reading?"
                ],
                takeaways: [
                    "Observe energy, formality, and group dynamics before engaging",
                    "Open V formations invite joining; closed circles mean privacy",
                    "Match your energy to the room's atmosphere"
                ]
            },
            {
                title: "Keeping Conversations Going",
                duration: "13 min",
                skill: "Conversation Flow",
                intro: "Ever had a conversation hit an awkward silence, {name}? Don't worry - we'll learn techniques to keep discussions flowing naturally.",
                content: `
                    <h2>Why Conversations Stall</h2>
                    <p>Conversations usually die when both people run out of things to say about the current topic. The solution? Have strategies ready.</p>

                    <h2>The Thread Technique</h2>
                    <p>Every statement someone makes contains multiple 'threads' you can pull on. Pick one and explore it.</p>

                    <div class="example-box">
                        <div class="example-title">Finding Threads</div>
                        <div class="example-dialogue">
                            <div class="dialogue-line">
                                <span class="dialogue-speaker other">Them:</span> "I just got back from visiting my sister in Brisbane."
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">Threads:</span>
                                <ul>
                                    <li>The trip itself (How was the flight? How long were you there?)</li>
                                    <li>Brisbane (Do you like it there? What did you do?)</li>
                                    <li>Their sister (Are you close? Does she like living there?)</li>
                                    <li>Family in general (Do you have other siblings?)</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <h2>Topic Transitions</h2>
                    <p>When a topic naturally ends, you can smoothly transition:</p>
                    <ul>
                        <li><strong>Association:</strong> "That reminds me..." or "Speaking of travel..."</li>
                        <li><strong>Contrast:</strong> "On a completely different note..."</li>
                        <li><strong>Return:</strong> "Going back to what you said earlier about..."</li>
                    </ul>

                    <h2>The Story Prompt</h2>
                    <p>Instead of questions, try prompts that invite stories:</p>

                    <div class="example-box">
                        <div class="example-title">Story Prompts</div>
                        <ul>
                            <li>"Tell me about..."</li>
                            <li>"What's the story behind..."</li>
                            <li>"I'd love to hear more about..."</li>
                            <li>"Walk me through..."</li>
                        </ul>
                    </div>

                    <div class="tip-box">
                        <div class="tip-box-title">The Awkward Silence Saver</div>
                        <p>If there's a pause, don't panic. You can say: "So, what else is new with you?" or revisit something from earlier: "Oh, I meant to ask - how did that [thing they mentioned] turn out?"</p>
                    </div>
                `,
                exercise: {
                    type: "text",
                    title: "Find the Threads",
                    subtitle: "Practice identifying conversation threads",
                    scenario: "Someone says: 'I've been learning to cook Italian food since I went to Rome last year.' List at least 3 threads you could explore.",
                    placeholder: "Thread 1:\nThread 2:\nThread 3:",
                    hint: "Think about: the cooking, the trip, Rome, Italy, the timeline..."
                },
                quiz: {
                    questions: [
                        {
                            question: "What is the 'Thread Technique'?",
                            options: ["Talking about sewing", "Finding multiple topics within one statement", "Connecting unrelated stories", "Ending conversations smoothly"],
                            correct: 1,
                            explanation: "The Thread Technique means identifying multiple topics within what someone says, giving you several directions to continue the conversation."
                        }
                    ]
                },
                reflection: [
                    "Think about your best conversations. What kept them flowing?",
                    "Which thread technique feels most natural to you?"
                ],
                takeaways: [
                    "Every statement contains multiple 'threads' to explore",
                    "Use transitions like 'That reminds me...' to shift topics smoothly",
                    "Story prompts ('Tell me about...') invite richer responses"
                ]
            },
            {
                title: "Ending Conversations Gracefully",
                duration: "10 min",
                skill: "Social Exits",
                intro: "Knowing how to exit a conversation gracefully is just as important as starting one, {name}. Let's learn to leave people with a positive impression.",
                content: `
                    <h2>Why Exits Matter</h2>
                    <p>The end of a conversation is what people remember most. A graceful exit leaves a good impression; an abrupt one can undo an entire good conversation.</p>

                    <h2>Signs It's Time to Wrap Up</h2>
                    <ul>
                        <li>The conversation has natural reached a conclusion</li>
                        <li>One or both of you seem distracted</li>
                        <li>You've been talking for a while and topics are repeating</li>
                        <li>Either person keeps checking their phone or watch</li>
                        <li>Responses are getting shorter</li>
                    </ul>

                    <h2>The 3-Part Exit</h2>

                    <div class="example-box">
                        <div class="example-title">The Formula</div>
                        <ol>
                            <li><strong>Signal:</strong> Show you're preparing to leave</li>
                            <li><strong>Appreciate:</strong> Express you enjoyed talking</li>
                            <li><strong>Future:</strong> Suggest or hope for future connection</li>
                        </ol>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Exit Examples</div>
                        <div class="example-dialogue">
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">Casual:</span> "Well, I should get going, but it was really nice talking to you. Maybe I'll see you around here again!"
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">With intent to reconnect:</span> "I've got to head out, but I really enjoyed this. Would you want to grab coffee sometime?"
                            </div>
                            <div class="dialogue-line">
                                <span class="dialogue-speaker">At an event:</span> "I'm going to mingle a bit more, but this was great. Let's connect on LinkedIn!"
                            </div>
                        </div>
                    </div>

                    <h2>Polite Exit Reasons</h2>
                    <ul>
                        <li>"I need to go say hi to someone before they leave"</li>
                        <li>"I should go refresh my drink"</li>
                        <li>"I'm going to grab some food"</li>
                        <li>"I need to make a quick call"</li>
                        <li>"I should get back to [task/person]"</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Pro Tip</div>
                        <p>You don't always need a reason. "I'm going to let you go" or "I won't keep you" works perfectly fine and is actually considerate.</p>
                    </div>

                    <div class="warning-box">
                        <div class="warning-box-title">What NOT to Do</div>
                        <p>Don't just walk away, don't make up obvious lies, don't look bored or check your phone repeatedly before leaving. A direct but warm exit is always better than a dishonest one.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What are the 3 parts of a graceful exit?",
                            options: ["Run, Hide, Escape", "Signal, Appreciate, Future", "Wave, Smile, Leave", "Excuse, Exit, Forget"],
                            correct: 1,
                            explanation: "Signal that you're leaving, Appreciate the conversation, and mention Future connection. This leaves people feeling good about the interaction."
                        }
                    ]
                },
                reflection: [
                    "Think of a time you struggled to end a conversation. What could you have said?",
                    "How do you feel when someone ends a conversation abruptly vs. gracefully?"
                ],
                takeaways: [
                    "Use the 3-part exit: Signal, Appreciate, Future",
                    "You don't always need a detailed reason to leave",
                    "The ending is what people remember most"
                ]
            },
            {
                title: "Conversation Practice Session",
                duration: "15 min",
                skill: "Integration",
                intro: "Time to put it all together, {name}! This lesson combines everything from Module 1 into practical scenarios you can practice.",
                content: `
                    <h2>Module 1 Recap</h2>
                    <p>You've learned the core building blocks of great conversations:</p>
                    <ul>
                        <li>Starting conversations with situational comments</li>
                        <li>Using FORD topics for small talk</li>
                        <li>Asking open-ended questions</li>
                        <li>Active listening with HEAR</li>
                        <li>Reading the room</li>
                        <li>Keeping conversations flowing with threads</li>
                        <li>Exiting gracefully</li>
                    </ul>

                    <h2>Practice Scenario 1: Coffee Shop</h2>
                    <div class="example-box">
                        <div class="example-title">The Situation</div>
                        <p>You're waiting for your coffee and notice someone also waiting who's wearing a t-shirt from a band you like.</p>
                        <p><strong>Your goal:</strong> Start a conversation, find common ground, have a brief pleasant exchange, and exit gracefully.</p>
                    </div>

                    <h2>Practice Scenario 2: Work Event</h2>
                    <div class="example-box">
                        <div class="example-title">The Situation</div>
                        <p>You're at a networking event and see someone standing alone looking at their phone. They seem approachable.</p>
                        <p><strong>Your goal:</strong> Introduce yourself, learn about their work, share about yours, and potentially exchange contact info.</p>
                    </div>

                    <h2>Practice Scenario 3: Friend's Party</h2>
                    <div class="example-box">
                        <div class="example-title">The Situation</div>
                        <p>Your friend introduces you to their colleague. Your friend then gets pulled away to greet other guests.</p>
                        <p><strong>Your goal:</strong> Keep the conversation going for a few minutes until you can naturally join another group or your friend returns.</p>
                    </div>

                    <div class="tip-box">
                        <div class="tip-box-title">Practice Tip</div>
                        <p>Try talking through these scenarios out loud, even to yourself. Hearing yourself say the words makes them feel more natural when you use them in real life.</p>
                    </div>

                    <h2>Your Conversation Toolkit</h2>
                    <p>Keep these ready in your mind:</p>
                    <ul>
                        <li>3 go-to conversation starters</li>
                        <li>5 reliable questions (FORD)</li>
                        <li>2-3 graceful exit lines</li>
                        <li>1 way to exchange contact info</li>
                    </ul>
                `,
                exercise: {
                    type: "text",
                    title: "Write Your Toolkit",
                    subtitle: "Create your personal conversation toolkit",
                    scenario: "Write out your personal go-to conversation starters, questions, and exit lines that feel natural to you.",
                    placeholder: "My conversation starters:\n1.\n2.\n3.\n\nMy go-to questions:\n1.\n2.\n3.\n\nMy exit lines:\n1.\n2.",
                    hint: "Choose ones that match your personality - authentic is better than perfect"
                },
                reflection: [
                    "Which skill from this module feels most natural to you already?",
                    "Which skill will you focus on practicing first?",
                    "Can you think of an upcoming situation where you could practice?"
                ],
                takeaways: [
                    "Prepare a personal toolkit of starters, questions, and exits",
                    "Practice scenarios out loud to build confidence",
                    "Real improvement comes from applying these skills in actual conversations"
                ]
            }
        ]
    },

    module2: {
        title: "Reading Social Cues",
        badge: "Week 3-4",
        lessons: [
            {
                title: "Understanding Body Language Basics",
                duration: "14 min",
                skill: "Non-Verbal Communication",
                intro: "{name}, did you know that over 50% of communication is non-verbal? Learning to read body language gives you powerful insights into what people are really feeling.",
                content: `
                    <h2>Why Body Language Matters</h2>
                    <p>Words tell you what people want you to know. Body language often reveals what they actually feel. Learning to read these signals helps you navigate social situations more effectively.</p>

                    <h2>Open vs. Closed Body Language</h2>

                    <div class="example-box">
                        <div class="example-title">Open Body Language (Positive Signs)</div>
                        <ul>
                            <li>Arms uncrossed, relaxed at sides</li>
                            <li>Facing you directly</li>
                            <li>Leaning slightly toward you</li>
                            <li>Palms visible</li>
                            <li>Relaxed shoulders</li>
                            <li>Feet pointed toward you</li>
                        </ul>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Closed Body Language (Discomfort Signs)</div>
                        <ul>
                            <li>Arms crossed over chest</li>
                            <li>Turned away or angled away</li>
                            <li>Leaning back</li>
                            <li>Hands hidden in pockets</li>
                            <li>Tense shoulders, hunched</li>
                            <li>Feet pointed toward exit</li>
                        </ul>
                    </div>

                    <div class="tip-box">
                        <div class="tip-box-title">The Feet Don't Lie</div>
                        <p>People often control their face and upper body, but forget about their feet. If someone's feet are pointed toward the door while talking to you, they may want to leave.</p>
                    </div>

                    <h2>Context Matters</h2>
                    <p>Important: Body language must be read in context. Someone with crossed arms might just be cold, not defensive. Look for clusters of signals, not single gestures.</p>

                    <div class="warning-box">
                        <div class="warning-box-title">Avoid Over-Interpretation</div>
                        <p>Don't assume one gesture means something specific. Look for multiple signals pointing in the same direction before drawing conclusions.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "Which is typically a sign of open, positive body language?",
                            options: ["Arms crossed", "Feet pointed at door", "Leaning toward you", "Looking at phone"],
                            correct: 2,
                            explanation: "Leaning toward someone shows interest and engagement. It's a positive sign that they're invested in the conversation."
                        },
                        {
                            question: "Why should you look for 'clusters' of body language signals?",
                            options: ["Single signals are always accurate", "Context affects meaning of individual gestures", "Body language is meaningless", "To show you're watching them"],
                            correct: 1,
                            explanation: "A single gesture can have many causes (crossed arms might mean cold). Multiple signals together give a more reliable picture."
                        }
                    ]
                },
                takeaways: [
                    "Over 50% of communication is non-verbal",
                    "Open body language (leaning in, uncrossed arms) signals interest",
                    "Look for clusters of signals, not single gestures"
                ]
            },
            {
                title: "Facial Expressions Decoded",
                duration: "15 min",
                skill: "Emotional Recognition",
                intro: "The face is the most expressive part of the body, {name}. Let's learn to recognize the universal emotions everyone displays.",
                content: `
                    <h2>The 7 Universal Emotions</h2>
                    <p>Research by Dr. Paul Ekman identified seven emotions that are expressed the same way across all cultures:</p>

                    <div class="example-box">
                        <div class="example-title">Universal Facial Expressions</div>
                        <ul>
                            <li><strong>Happiness:</strong> Corners of mouth raised, crow's feet around eyes, raised cheeks</li>
                            <li><strong>Sadness:</strong> Inner eyebrows raised, corners of mouth down, lower lip may pout</li>
                            <li><strong>Anger:</strong> Eyebrows down and together, intense stare, lips pressed thin or teeth showing</li>
                            <li><strong>Fear:</strong> Eyes wide, eyebrows raised, mouth slightly open</li>
                            <li><strong>Surprise:</strong> Eyebrows high, eyes wide, jaw drops open</li>
                            <li><strong>Disgust:</strong> Nose wrinkled, upper lip raised, eyebrows lowered</li>
                            <li><strong>Contempt:</strong> One corner of mouth raised (asymmetric)</li>
                        </ul>
                    </div>

                    <h2>Real vs. Fake Smiles</h2>
                    <p>A genuine smile (called a "Duchenne smile") involves the whole face:</p>
                    <ul>
                        <li><strong>Real smile:</strong> Eyes crinkle, cheeks lift, happens naturally</li>
                        <li><strong>Polite/fake smile:</strong> Only mouth moves, eyes stay flat, looks posed</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The Eye Check</div>
                        <p>Look at the eyes to tell if a smile is genuine. Real smiles create "crow's feet" wrinkles at the outer corners of the eyes. The eyes "smile" along with the mouth.</p>
                    </div>

                    <h2>Micro-Expressions</h2>
                    <p>These are very brief facial expressions (1/25th of a second) that reveal true feelings before a person can control their face. They're hard to catch but valuable when you notice them.</p>

                    <div class="warning-box">
                        <div class="warning-box-title">Practice Needed</div>
                        <p>Reading facial expressions takes practice. Start by watching TV with the sound off and trying to identify emotions. Then practice observing in low-stakes real situations.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "How can you tell a real smile from a fake one?",
                            options: ["Real smiles are bigger", "Real smiles involve the eyes crinkling", "Fake smiles last longer", "There's no way to tell"],
                            correct: 1,
                            explanation: "A genuine 'Duchenne smile' involves the eyes - you'll see crow's feet wrinkles and the cheeks lift. A fake smile only moves the mouth."
                        }
                    ]
                },
                reflection: [
                    "Which facial expression do you find easiest to recognize?",
                    "Which is hardest for you to identify?"
                ],
                takeaways: [
                    "Seven universal emotions are expressed the same across all cultures",
                    "Real smiles involve eye crinkling (crow's feet)",
                    "Practice reading faces by watching TV with sound off"
                ]
            },
            {
                title: "Tone of Voice Signals",
                duration: "12 min",
                skill: "Vocal Awareness",
                intro: "{name}, it's not just what people say - it's how they say it. Tone of voice carries enormous emotional information.",
                content: `
                    <h2>The Music of Speech</h2>
                    <p>When people speak, their voice has several components beyond words:</p>
                    <ul>
                        <li><strong>Pitch:</strong> High or low</li>
                        <li><strong>Volume:</strong> Loud or soft</li>
                        <li><strong>Speed:</strong> Fast or slow</li>
                        <li><strong>Rhythm:</strong> Flowing or choppy</li>
                        <li><strong>Quality:</strong> Warm, cold, tense, relaxed</li>
                    </ul>

                    <h2>What Tone Changes Mean</h2>

                    <div class="example-box">
                        <div class="example-title">Common Tone Patterns</div>
                        <ul>
                            <li><strong>Higher pitch + faster:</strong> Often excitement or anxiety</li>
                            <li><strong>Lower pitch + slower:</strong> Often sadness or seriousness</li>
                            <li><strong>Louder + faster:</strong> Often anger or enthusiasm</li>
                            <li><strong>Softer + slower:</strong> Often intimacy or uncertainty</li>
                            <li><strong>Monotone:</strong> Often boredom or discomfort</li>
                        </ul>
                    </div>

                    <h2>Mismatches Are Clues</h2>
                    <p>When someone's words don't match their tone, trust the tone. "I'm fine" said with a tight, high voice usually means they're not fine.</p>

                    <div class="tip-box">
                        <div class="tip-box-title">Listen for Changes</div>
                        <p>Rather than trying to analyze every vocal quality, notice when someone's tone changes. A sudden shift often signals an emotional change worth paying attention to.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "When words and tone don't match, you should generally:",
                            options: ["Trust the words", "Trust the tone", "Ignore both", "Ask directly every time"],
                            correct: 1,
                            explanation: "Tone is harder to fake than words. When someone says 'I'm fine' in a stressed voice, the tone is usually more accurate."
                        }
                    ]
                },
                takeaways: [
                    "Tone includes pitch, volume, speed, rhythm, and quality",
                    "When words and tone mismatch, tone is usually more honest",
                    "Notice changes in tone - they signal emotional shifts"
                ]
            },
            {
                title: "Signs Someone Is Interested",
                duration: "14 min",
                skill: "Interest Recognition",
                intro: "One of the most useful skills in dating is recognizing when someone is interested in you, {name}. Let's learn the signs.",
                content: `
                    <h2>Engagement Signals</h2>
                    <p>When someone is interested (romantically or just in the conversation), they show these behaviors:</p>

                    <div class="example-box">
                        <div class="example-title">Positive Interest Signs</div>
                        <ul>
                            <li>They maintain eye contact and look at you often</li>
                            <li>They lean in toward you</li>
                            <li>They ask you questions about yourself</li>
                            <li>They remember details you've shared</li>
                            <li>They find excuses to keep the conversation going</li>
                            <li>They laugh at your jokes (even mediocre ones)</li>
                            <li>They initiate contact or suggest meeting again</li>
                        </ul>
                    </div>

                    <h2>Romantic Interest Specifically</h2>
                    <p>Beyond general interest, romantic attraction often includes:</p>
                    <ul>
                        <li>Longer eye contact than socially normal</li>
                        <li>Finding reasons for light physical touch</li>
                        <li>Playing with hair (often women)</li>
                        <li>Mirroring your posture and gestures</li>
                        <li>Preening behaviors (adjusting clothes, checking appearance)</li>
                        <li>Standing closer than typical social distance</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Look for Clusters</div>
                        <p>One sign alone doesn't mean much. Look for 3+ positive signals happening together before assuming interest. And the most reliable sign? They make effort to see you again.</p>
                    </div>

                    <h2>Testing Interest</h2>
                    <p>If you're unsure, you can test their interest:</p>
                    <ul>
                        <li>Lean in slightly - do they lean in too?</li>
                        <li>Suggest continuing the conversation somewhere else</li>
                        <li>Mention a future event - do they seem interested in joining?</li>
                    </ul>
                `,
                quiz: {
                    questions: [
                        {
                            question: "Which is a reliable sign of interest?",
                            options: ["They check their phone while you talk", "They ask questions and remember your answers", "They give one-word responses", "They look around the room often"],
                            correct: 1,
                            explanation: "Someone who asks questions and remembers details is showing genuine investment in getting to know you."
                        }
                    ]
                },
                takeaways: [
                    "Look for clusters of positive signals, not just one",
                    "Interest shows through questions, attention, and effort",
                    "The most reliable sign is they make effort to see you again"
                ]
            },
            {
                title: "Signs Someone Wants Space",
                duration: "12 min",
                skill: "Boundary Recognition",
                intro: "Equally important, {name}, is recognizing when someone isn't interested or needs space. This protects both you and them.",
                content: `
                    <h2>Disengagement Signals</h2>
                    <p>These signs suggest someone wants to end the interaction or isn't interested:</p>

                    <div class="example-box">
                        <div class="example-title">Warning Signs</div>
                        <ul>
                            <li>Short, one-word answers</li>
                            <li>Looking around the room or at their phone</li>
                            <li>Turning body away from you</li>
                            <li>Stepping back when you step forward</li>
                            <li>Checking the time</li>
                            <li>Not asking you any questions back</li>
                            <li>Mentioning they need to leave or find someone</li>
                        </ul>
                    </div>

                    <h2>Polite Rejection Signs</h2>
                    <p>People often try to reject politely, which can be confusing. Watch for:</p>
                    <ul>
                        <li>"I'm really busy right now" (without suggesting another time)</li>
                        <li>Vague responses to plans ("Maybe," "We'll see")</li>
                        <li>Not responding to messages or very delayed responses</li>
                        <li>Always having excuses when you suggest meeting</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The Key Difference</div>
                        <p>Interested people make effort. If someone says they're busy but suggests another time, that's interest. If they just say they're busy with no alternative, that's usually a polite no.</p>
                    </div>

                    <h2>What to Do</h2>
                    <p>When you notice these signs:</p>
                    <ul>
                        <li>Don't take it personally - compatibility varies</li>
                        <li>Exit the conversation gracefully</li>
                        <li>Respect their signals - don't push harder</li>
                        <li>Move on to someone who shows mutual interest</li>
                    </ul>

                    <div class="warning-box">
                        <div class="warning-box-title">Respect Boundaries</div>
                        <p>If someone shows disinterest, respect it. Pushing harder makes them uncomfortable and won't change their mind. Your energy is better spent on people who reciprocate.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What's the difference between interested-busy and polite rejection?",
                            options: ["There's no difference", "Interested people suggest alternative times", "Busy people are always lying", "You should always push harder"],
                            correct: 1,
                            explanation: "Someone genuinely interested but busy will often suggest an alternative time or ask for a rain check. Just 'I'm busy' without alternatives is usually a polite no."
                        }
                    ]
                },
                takeaways: [
                    "Short answers, looking away, and body turned away signal disinterest",
                    "Interested people make effort; disinterested people make excuses",
                    "Respect these signals and redirect your energy elsewhere"
                ]
            },
            {
                title: "Understanding Personal Space",
                duration: "10 min",
                skill: "Spatial Awareness",
                intro: "Personal space varies by culture and relationship, {name}. Getting it right helps people feel comfortable around you.",
                content: `
                    <h2>The Four Distance Zones</h2>
                    <p>Anthropologist Edward Hall identified four distance zones:</p>

                    <div class="example-box">
                        <div class="example-title">Personal Space Zones</div>
                        <ul>
                            <li><strong>Intimate (0-45cm):</strong> Reserved for partners, family, close friends</li>
                            <li><strong>Personal (45cm-1.2m):</strong> Friends, familiar acquaintances</li>
                            <li><strong>Social (1.2-3.6m):</strong> Strangers, professional interactions</li>
                            <li><strong>Public (3.6m+):</strong> Public speaking, addressing groups</li>
                        </ul>
                    </div>

                    <h2>Reading Space Preferences</h2>
                    <p>Notice if someone:</p>
                    <ul>
                        <li><strong>Steps back:</strong> You're too close for their comfort</li>
                        <li><strong>Steps forward:</strong> They're comfortable being closer</li>
                        <li><strong>Stands at an angle:</strong> Less confrontational, friendly</li>
                        <li><strong>Creates barriers:</strong> Holding objects between you, turning sideways</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The Step-Back Test</div>
                        <p>If you're unsure about distance, stand at a comfortable social distance. If they step closer, they're comfortable with less space. If they step back, give them more room.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What should you do if someone steps back when you're talking to them?",
                            options: ["Step forward to close the gap", "Give them more space", "Ignore it", "Ask why they're moving away"],
                            correct: 1,
                            explanation: "Stepping back is their way of indicating they need more space. Respect this by maintaining the new distance."
                        }
                    ]
                },
                takeaways: [
                    "Four zones: intimate, personal, social, public",
                    "Start at social distance and let them set the pace",
                    "If they step back, respect their space preference"
                ]
            },
            {
                title: "Context Changes Everything",
                duration: "11 min",
                skill: "Situational Reading",
                intro: "{name}, the same behavior can mean different things in different contexts. Let's learn to factor in the situation.",
                content: `
                    <h2>Same Signal, Different Meaning</h2>
                    <p>Consider crossed arms:</p>
                    <ul>
                        <li>In a cold room: Probably just cold</li>
                        <li>During an argument: Likely defensive</li>
                        <li>While listening intently: Could be comfortable focus</li>
                        <li>Standing alone at a party: Might be self-protective</li>
                    </ul>

                    <h2>Environmental Factors</h2>
                    <p>Always consider:</p>
                    <ul>
                        <li><strong>Temperature:</strong> Cold can cause closed body language</li>
                        <li><strong>Noise level:</strong> Leaning in might just be to hear</li>
                        <li><strong>Crowding:</strong> Standing close might be unavoidable</li>
                        <li><strong>Time:</strong> Late night = tiredness, not disinterest</li>
                        <li><strong>Social norms:</strong> Different cultures, different rules</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The Baseline</div>
                        <p>Try to establish someone's baseline behavior before judging changes. Some people naturally cross their arms or avoid eye contact. Changes from their norm are more meaningful than single observations.</p>
                    </div>
                `,
                takeaways: [
                    "Always consider environmental factors",
                    "Establish a baseline before judging behavior changes",
                    "The same gesture can mean different things in different contexts"
                ]
            },
            {
                title: "Practicing Social Cue Reading",
                duration: "12 min",
                skill: "Integration",
                intro: "Let's put your social cue reading skills to the test, {name}. Practice makes these skills automatic.",
                content: `
                    <h2>Module 2 Recap</h2>
                    <p>You've learned to read:</p>
                    <ul>
                        <li>Body language (open vs. closed)</li>
                        <li>Facial expressions (7 universal emotions)</li>
                        <li>Tone of voice</li>
                        <li>Signs of interest and disinterest</li>
                        <li>Personal space preferences</li>
                        <li>Contextual factors</li>
                    </ul>

                    <h2>Practice Exercise: The Coffee Shop</h2>
                    <div class="example-box">
                        <div class="example-title">Scenario</div>
                        <p>You're sitting in a coffee shop. A person at the next table:</p>
                        <ul>
                            <li>Glances at you and smiles briefly</li>
                            <li>Removes their earbuds</li>
                            <li>Turns their body slightly toward you</li>
                            <li>Makes eye contact again</li>
                        </ul>
                        <p><strong>What are these cues suggesting?</strong></p>
                    </div>

                    <h2>Daily Practice Ideas</h2>
                    <ul>
                        <li>Watch TV with sound off - identify emotions</li>
                        <li>People-watch in public - guess relationships</li>
                        <li>Notice your own body language in different moods</li>
                        <li>Ask trusted friends to give you feedback</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The Golden Rule</div>
                        <p>When in doubt, ask. "You seem like you might be [tired/busy/upset] - is everything okay?" shows you're paying attention and care about their experience.</p>
                    </div>
                `,
                exercise: {
                    type: "text",
                    title: "Social Cue Analysis",
                    subtitle: "Analyze the coffee shop scenario",
                    scenario: "Based on the scenario above (glances, smiles, removes earbuds, turns toward you, makes eye contact again), what do you think this person's body language is saying? Would you approach them?",
                    placeholder: "Write your analysis here...",
                    hint: "Consider: Are these open or closed signals? Is there a cluster of behaviors pointing one direction?"
                },
                reflection: [
                    "Which social cues do you find easiest to read?",
                    "Which do you find most challenging?",
                    "How might practicing these skills change your social interactions?"
                ],
                takeaways: [
                    "Combine all cue types for the most accurate reading",
                    "Practice regularly through observation and feedback",
                    "When in doubt, it's okay to ask directly"
                ]
            },
            {
                title: "Social Cue Reading Assessment",
                duration: "10 min",
                skill: "Self-Assessment",
                intro: "Well done reaching the end of Module 2, {name}! Let's assess your understanding and prepare for Module 3.",
                content: `
                    <h2>Knowledge Check</h2>
                    <p>This assessment will help you identify areas to continue practicing.</p>

                    <h2>Key Skills Covered</h2>
                    <ul>
                        <li>Recognizing open vs. closed body language</li>
                        <li>Identifying the 7 universal facial expressions</li>
                        <li>Distinguishing real from fake smiles</li>
                        <li>Reading tone of voice</li>
                        <li>Recognizing interest and disinterest signals</li>
                        <li>Understanding personal space zones</li>
                        <li>Accounting for context</li>
                    </ul>

                    <h2>Real-World Application</h2>
                    <p>Over the next week, set a goal to consciously practice reading social cues in at least one interaction per day. Notice:</p>
                    <ul>
                        <li>What the person's body language tells you</li>
                        <li>Whether their tone matches their words</li>
                        <li>How close they choose to stand</li>
                        <li>Signs of interest or disengagement</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Next Steps</div>
                        <p>In Module 3, we'll build on these skills to learn how to turn acquaintances into friends. Understanding social cues will help you know when someone is ready to deepen a connection.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "A genuine smile is called a:",
                            options: ["Polite smile", "Duchenne smile", "Social smile", "Quick smile"],
                            correct: 1,
                            explanation: "A Duchenne smile (named after the researcher who identified it) involves the eye muscles and creates crow's feet wrinkles."
                        },
                        {
                            question: "Why is it important to look for clusters of signals?",
                            options: ["Individual signals are always wrong", "It's polite to stare", "Single signals can have multiple meanings", "Clusters are easier to see"],
                            correct: 2,
                            explanation: "A single signal (like crossed arms) can have many explanations. Multiple signals together give you a clearer, more reliable picture."
                        },
                        {
                            question: "If someone keeps giving short answers and looking around the room, they probably:",
                            options: ["Are very interested", "Want to end the conversation", "Are just shy", "Are testing you"],
                            correct: 1,
                            explanation: "Short answers combined with looking around suggests disengagement. They're signaling they want to move on."
                        }
                    ]
                },
                reflection: [
                    "What's one social cue reading skill you've already improved on?",
                    "What situation in your life would benefit most from better cue reading?",
                    "How will you practice these skills this week?"
                ],
                takeaways: [
                    "Social cue reading improves with conscious practice",
                    "These skills form the foundation for deeper connections",
                    "Continue practicing in daily interactions"
                ]
            }
        ]
    },

    module3: {
        title: "Building Friendships",
        badge: "Week 5-6",
        lessons: [
            {
                title: "From Acquaintance to Friend",
                duration: "12 min",
                skill: "Relationship Building",
                intro: "{name}, turning acquaintances into friends is a skill you can learn. It's about consistency, initiative, and creating shared experiences.",
                content: `
                    <h2>The Friendship Formula</h2>
                    <p>Research shows friendship = Proximity + Frequency + Duration + Intensity</p>
                    <ul>
                        <li><strong>Proximity:</strong> Being in the same place</li>
                        <li><strong>Frequency:</strong> How often you interact</li>
                        <li><strong>Duration:</strong> How long you spend together</li>
                        <li><strong>Intensity:</strong> How meaningful the interactions are</li>
                    </ul>

                    <h2>The Three Stages of Friendship</h2>
                    <div class="example-box">
                        <div class="example-title">Friendship Progression</div>
                        <ol>
                            <li><strong>Acquaintance:</strong> You recognize each other, exchange pleasantries</li>
                            <li><strong>Casual Friend:</strong> You make plans, share some personal info</li>
                            <li><strong>Close Friend:</strong> You share vulnerabilities, support each other</li>
                        </ol>
                    </div>

                    <h2>Taking Initiative</h2>
                    <p>Someone has to make the first move. Waiting for others to initiate can leave you waiting forever.</p>

                    <div class="tip-box">
                        <div class="tip-box-title">The 2-for-1 Rule</div>
                        <p>If you initiate twice and they don't reciprocate, they might not be interested in deepening the friendship. That's okay - move on to someone more receptive.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What are the four components of the friendship formula?",
                            options: ["Time, Money, Energy, Luck", "Proximity, Frequency, Duration, Intensity", "Humor, Intelligence, Looks, Status", "Talking, Texting, Meeting, Calling"],
                            correct: 1,
                            explanation: "Proximity + Frequency + Duration + Intensity = Friendship. You need to be around each other, often, for meaningful periods."
                        }
                    ]
                },
                takeaways: [
                    "Friendship requires proximity, frequency, duration, and intensity",
                    "Someone has to take initiative - let it be you",
                    "Use the 2-for-1 rule to gauge reciprocal interest"
                ]
            },
            {
                title: "Making Plans That Stick",
                duration: "11 min",
                skill: "Social Planning",
                intro: "Vague plans rarely happen, {name}. Let's learn how to make plans that actually turn into meetups.",
                content: `
                    <h2>Why Plans Fall Through</h2>
                    <p>Vague suggestions like "We should hang out sometime" rarely become real because:</p>
                    <ul>
                        <li>No specific date or time</li>
                        <li>No clear activity</li>
                        <li>Nobody takes responsibility for follow-up</li>
                    </ul>

                    <h2>The Specific Invitation Formula</h2>
                    <div class="example-box">
                        <div class="example-title">Instead of vague, be specific</div>
                        <p><strong>Vague:</strong> "We should get coffee sometime"</p>
                        <p><strong>Specific:</strong> "Want to grab coffee Saturday morning? There's a great place on Main Street"</p>
                    </div>

                    <h2>Include These Elements</h2>
                    <ul>
                        <li><strong>What:</strong> The activity</li>
                        <li><strong>When:</strong> Specific day and time</li>
                        <li><strong>Where:</strong> The location</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Make It Easy</div>
                        <p>The easier you make it to say yes, the more likely they will. Suggest something low-commitment, convenient, and with an easy exit if needed (coffee vs. a 3-hour dinner).</p>
                    </div>

                    <h2>Following Up</h2>
                    <p>Send a confirmation message the day before: "Still on for coffee tomorrow at 10?" This prevents no-shows and shows you're organized.</p>
                `,
                exercise: {
                    type: "text",
                    title: "Create a Specific Invitation",
                    subtitle: "Turn a vague plan into a specific one",
                    scenario: "You met someone at a book club who mentioned they like hiking. Write a specific invitation to spend time together.",
                    placeholder: "Write your specific invitation here...",
                    hint: "Include what, when, and where. Make it easy to say yes."
                },
                takeaways: [
                    "Vague plans fail - be specific about what, when, and where",
                    "Make it easy to say yes with low-commitment activities",
                    "Confirm plans the day before"
                ]
            },
            {
                title: "Building Shared Experiences",
                duration: "13 min",
                skill: "Memory Making",
                intro: "Shared experiences are the foundation of strong friendships, {name}. Let's explore how to create meaningful moments together.",
                content: `
                    <h2>Why Experiences Matter</h2>
                    <p>Doing things together creates:</p>
                    <ul>
                        <li>Shared memories to reference and laugh about</li>
                        <li>Inside jokes that bond you together</li>
                        <li>Opportunities to see different sides of each other</li>
                        <li>Topics for future conversations</li>
                    </ul>

                    <h2>Types of Activities</h2>
                    <div class="example-box">
                        <div class="example-title">Low-Key Options</div>
                        <ul>
                            <li>Coffee or lunch</li>
                            <li>Walking in a park</li>
                            <li>Watching a movie/show</li>
                            <li>Board game nights</li>
                        </ul>
                    </div>
                    <div class="example-box">
                        <div class="example-title">More Active Options</div>
                        <ul>
                            <li>Hiking or biking</li>
                            <li>Taking a class together</li>
                            <li>Attending events (concerts, sports)</li>
                            <li>Day trips</li>
                        </ul>
                    </div>

                    <h2>Activity Selection Tips</h2>
                    <ul>
                        <li>Match the activity to their interests</li>
                        <li>Start with shorter commitments</li>
                        <li>Choose activities that allow conversation</li>
                        <li>Have backup plans if something falls through</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The Conversation Balance</div>
                        <p>Some activities (like movies) don't allow much talking. Mix these with activities where you can actually chat. A movie followed by dinner gives you something to discuss.</p>
                    </div>
                `,
                takeaways: [
                    "Shared experiences create memories and inside jokes",
                    "Match activities to their interests",
                    "Choose activities that allow conversation"
                ]
            },
            {
                title: "Deepening Conversations",
                duration: "14 min",
                skill: "Vulnerability",
                intro: "Surface-level small talk can only take you so far, {name}. Let's learn how to have deeper conversations that build real connection.",
                content: `
                    <h2>The Levels of Conversation</h2>
                    <div class="example-box">
                        <div class="example-title">Conversation Depth Levels</div>
                        <ol>
                            <li><strong>Level 1 - Facts:</strong> "I work in accounting"</li>
                            <li><strong>Level 2 - Opinions:</strong> "I think remote work is better"</li>
                            <li><strong>Level 3 - Feelings:</strong> "I feel overwhelmed lately"</li>
                            <li><strong>Level 4 - Values:</strong> "Family is most important to me"</li>
                            <li><strong>Level 5 - Vulnerabilities:</strong> "I struggle with feeling like I belong"</li>
                        </ol>
                    </div>

                    <h2>Going Deeper Gradually</h2>
                    <p>Don't jump from Level 1 to Level 5. Gradually share more as trust builds. Match their depth - if they share something personal, you can too.</p>

                    <h2>Questions That Go Deeper</h2>
                    <ul>
                        <li>"What made you choose that path?"</li>
                        <li>"How do you feel about that?"</li>
                        <li>"What's most important to you about...?"</li>
                        <li>"What do you wish more people understood about...?"</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Reciprocal Vulnerability</div>
                        <p>Sharing something personal invites them to do the same. "I've been feeling stressed about work lately" opens the door for them to share their struggles too.</p>
                    </div>

                    <div class="warning-box">
                        <div class="warning-box-title">Too Much Too Soon</div>
                        <p>Avoid sharing your deepest traumas with new acquaintances. Save the heavy stuff for established friendships. Oversharing early can make people uncomfortable.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What's the right approach to deepening conversations?",
                            options: ["Share everything immediately", "Never share personal things", "Gradually increase depth as trust builds", "Only ask questions, never share"],
                            correct: 2,
                            explanation: "Building trust takes time. Gradually sharing more personal things as the friendship develops creates sustainable intimacy."
                        }
                    ]
                },
                takeaways: [
                    "Conversations have depth levels from facts to vulnerabilities",
                    "Go deeper gradually as trust builds",
                    "Match the other person's level of sharing"
                ]
            },
            {
                title: "Maintaining Friendships",
                duration: "11 min",
                skill: "Consistency",
                intro: "Making friends is only half the battle, {name}. Keeping them requires ongoing effort and attention.",
                content: `
                    <h2>The Maintenance Mindset</h2>
                    <p>Friendships are like plants - they need regular watering. Without attention, they wither.</p>

                    <h2>Simple Maintenance Actions</h2>
                    <ul>
                        <li>Send occasional "thinking of you" messages</li>
                        <li>Remember and acknowledge important dates</li>
                        <li>Share things that remind you of them</li>
                        <li>Make regular plans, even if infrequent</li>
                        <li>Respond to their messages reasonably quickly</li>
                    </ul>

                    <h2>Using Technology</h2>
                    <div class="tip-box">
                        <div class="tip-box-title">Set Reminders</div>
                        <p>Use your phone to set reminders to reach out to friends. "Check in with [friend]" every few weeks helps maintain connections you might otherwise forget.</p>
                    </div>

                    <h2>Quality Over Quantity</h2>
                    <p>You can only maintain so many close friendships. It's better to have 3-5 well-maintained friendships than 20 neglected ones.</p>

                    <div class="warning-box">
                        <div class="warning-box-title">One-Sided Friendships</div>
                        <p>If you're always the one initiating, it might be time to re-evaluate. Healthy friendships have mutual effort. Don't cling to people who don't reciprocate.</p>
                    </div>
                `,
                takeaways: [
                    "Friendships require ongoing maintenance",
                    "Use technology to remind yourself to reach out",
                    "Quality matters more than quantity"
                ]
            },
            {
                title: "Handling Friendship Challenges",
                duration: "12 min",
                skill: "Conflict Resolution",
                intro: "Even good friendships hit bumps, {name}. Let's learn how to navigate challenges without losing the relationship.",
                content: `
                    <h2>Common Friendship Challenges</h2>
                    <ul>
                        <li>Misunderstandings or miscommunication</li>
                        <li>Feeling left out or unimportant</li>
                        <li>Different expectations about the friendship</li>
                        <li>Changes in life circumstances</li>
                        <li>Minor conflicts or disagreements</li>
                    </ul>

                    <h2>The Repair Approach</h2>
                    <div class="example-box">
                        <div class="example-title">Steps for Addressing Issues</div>
                        <ol>
                            <li><strong>Notice:</strong> Recognize something is wrong</li>
                            <li><strong>Name:</strong> Identify the specific issue</li>
                            <li><strong>Talk:</strong> Bring it up directly but kindly</li>
                            <li><strong>Listen:</strong> Hear their perspective</li>
                            <li><strong>Resolve:</strong> Find a way forward together</li>
                        </ol>
                    </div>

                    <h2>How to Bring Up Issues</h2>
                    <p>Use "I" statements rather than "you" accusations:</p>
                    <ul>
                        <li>"I felt hurt when..." vs. "You hurt me when..."</li>
                        <li>"I need more communication" vs. "You never text me"</li>
                        <li>"I was confused about..." vs. "You were confusing"</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Timing Matters</div>
                        <p>Don't address issues when either person is tired, stressed, or in public. Choose a calm moment for important conversations.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "When addressing issues with friends, you should use:",
                            options: ["'You' statements", "'I' statements", "Silent treatment", "Social media posts"],
                            correct: 1,
                            explanation: "'I' statements express your feelings without blaming, making the other person less defensive and more likely to hear you."
                        }
                    ]
                },
                takeaways: [
                    "Address issues directly but kindly",
                    "Use 'I' statements instead of 'you' accusations",
                    "Choose the right time for difficult conversations"
                ]
            },
            {
                title: "Finding Your People",
                duration: "13 min",
                skill: "Community Building",
                intro: "{name}, some friendships flow naturally because you have genuine compatibility. Let's talk about finding people who 'get' you.",
                content: `
                    <h2>Where to Find Compatible People</h2>
                    <p>The best friendships often come from shared interests or values:</p>
                    <ul>
                        <li>Hobby groups and clubs</li>
                        <li>Classes (cooking, art, fitness)</li>
                        <li>Volunteer organizations</li>
                        <li>Religious or spiritual communities</li>
                        <li>Online communities for your interests</li>
                        <li>Support groups</li>
                    </ul>

                    <h2>The Autism Community</h2>
                    <p>Many people find deep understanding in autism-friendly spaces:</p>
                    <ul>
                        <li>Autism support groups</li>
                        <li>Neurodivergent meetups</li>
                        <li>Online autism communities</li>
                        <li>Special interest groups for autistic adults</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Shared Special Interests</div>
                        <p>Your special interests are friendship superpowers. Finding others who share your passion creates instant connection and endless conversation topics.</p>
                    </div>

                    <h2>Quantity Leads to Quality</h2>
                    <p>The more people you meet, the more likely you'll find the right ones. Don't expect every person to become a close friend - that's normal.</p>
                `,
                takeaways: [
                    "Shared interests create natural connection points",
                    "Autism-friendly spaces offer unique understanding",
                    "Your special interests can help you find compatible friends"
                ]
            },
            {
                title: "Friendship Skills Practice",
                duration: "12 min",
                skill: "Integration",
                intro: "Let's put all your friendship-building skills together, {name}. This final lesson focuses on practical application.",
                content: `
                    <h2>Module 3 Recap</h2>
                    <ul>
                        <li>The friendship formula: proximity + frequency + duration + intensity</li>
                        <li>Making specific plans that actually happen</li>
                        <li>Creating shared experiences</li>
                        <li>Deepening conversations gradually</li>
                        <li>Maintaining friendships over time</li>
                        <li>Handling challenges</li>
                        <li>Finding your people</li>
                    </ul>

                    <h2>Your Friendship Action Plan</h2>
                    <p>This week, commit to:</p>
                    <ol>
                        <li>Identify one acquaintance you'd like to know better</li>
                        <li>Make a specific plan with them</li>
                        <li>During the meetup, try asking one deeper question</li>
                        <li>Follow up afterward with a message</li>
                    </ol>

                    <div class="tip-box">
                        <div class="tip-box-title">Moving to Module 4</div>
                        <p>The skills you've learned about building friendships directly apply to dating. Module 4 will build on this foundation to help you navigate romantic relationships.</p>
                    </div>
                `,
                exercise: {
                    type: "text",
                    title: "Create Your Friendship Action Plan",
                    subtitle: "Make it concrete",
                    scenario: "Write down: 1) An acquaintance you want to know better, 2) A specific activity you could invite them to, 3) One deeper question you could ask them",
                    placeholder: "1. Acquaintance:\n\n2. Activity and specific plan:\n\n3. Deeper question to ask:",
                    hint: "Be specific - vague plans don't happen!"
                },
                takeaways: [
                    "Friendship skills transfer directly to dating",
                    "Take action this week with a specific plan",
                    "Small consistent efforts build strong friendships"
                ]
            }
        ]
    },

    module4: {
        title: "Dating Basics",
        badge: "Week 7-8",
        lessons: [
            {
                title: "Understanding Dating Culture",
                duration: "12 min",
                skill: "Dating Awareness",
                intro: "Welcome to the dating module, {name}! Let's start by understanding what dating actually looks like today.",
                content: `
                    <h2>What Is Dating?</h2>
                    <p>Dating is the process of getting to know potential romantic partners through spending time together. It's essentially friendship-building with romantic potential.</p>

                    <h2>Modern Dating Options</h2>
                    <ul>
                        <li><strong>Traditional:</strong> Meeting through friends, work, hobbies</li>
                        <li><strong>Online:</strong> Dating apps and websites</li>
                        <li><strong>Social:</strong> Events, meetups, classes</li>
                        <li><strong>Interest-based:</strong> Clubs, communities, fandoms</li>
                    </ul>

                    <h2>The Dating Mindset</h2>
                    <p>Dating is about finding compatibility, not "winning" someone over. You're both evaluating whether you're a good match.</p>

                    <div class="tip-box">
                        <div class="tip-box-title">Reframe Rejection</div>
                        <p>If someone isn't interested, they've saved you time. You want someone who genuinely wants to be with you, not someone you convinced.</p>
                    </div>

                    <div class="warning-box">
                        <div class="warning-box-title">Go at Your Own Pace</div>
                        <p>There's no "right" timeline for dating. Some people date frequently, others rarely. Do what feels right for you.</p>
                    </div>
                `,
                takeaways: [
                    "Dating is getting to know potential romantic partners",
                    "Multiple pathways exist (apps, social, interest-based)",
                    "You're evaluating compatibility, not competing"
                ]
            },
            {
                title: "Creating Dating Profiles",
                duration: "14 min",
                skill: "Self-Presentation",
                intro: "If you choose to try online dating, {name}, your profile is your first impression. Let's make it authentic and effective.",
                content: `
                    <h2>Profile Photo Tips</h2>
                    <ul>
                        <li>Use recent, clear photos of your face</li>
                        <li>Smile naturally in at least one photo</li>
                        <li>Include photos showing your interests</li>
                        <li>Avoid group photos as your main picture</li>
                        <li>Use good lighting (natural light is best)</li>
                    </ul>

                    <h2>Writing Your Bio</h2>
                    <div class="example-box">
                        <div class="example-title">Good Bio Formula</div>
                        <ol>
                            <li>Something interesting about you</li>
                            <li>What you enjoy doing</li>
                            <li>What you're looking for</li>
                            <li>A conversation starter or hook</li>
                        </ol>
                    </div>

                    <h2>To Disclose or Not</h2>
                    <p>Whether to mention autism in your profile is personal. Options:</p>
                    <ul>
                        <li><strong>Upfront:</strong> Filters for accepting people early</li>
                        <li><strong>Early conversation:</strong> Mention after matching</li>
                        <li><strong>First date:</strong> Share when meeting in person</li>
                        <li><strong>As it comes up:</strong> When relevant to conversation</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Be Authentically You</div>
                        <p>Don't pretend to be someone you're not. The goal is finding someone who likes the real you.</p>
                    </div>
                `,
                exercise: {
                    type: "text",
                    title: "Draft Your Bio",
                    subtitle: "Write a dating profile bio",
                    scenario: "Using the formula above, write a short dating profile bio that represents you authentically.",
                    placeholder: "Something interesting about me:\n\nWhat I enjoy:\n\nWhat I'm looking for:\n\nConversation starter:",
                    hint: "Be specific! 'I love hiking' is less interesting than 'I've hiked 12 national parks'"
                },
                takeaways: [
                    "Good photos: recent, clear, smiling, showing interests",
                    "Bio should be specific and give conversation hooks",
                    "Disclosure timing is a personal choice"
                ]
            },
            {
                title: "Starting Conversations Online",
                duration: "11 min",
                skill: "Online Communication",
                intro: "Matching is just the beginning, {name}. Let's learn how to turn matches into meaningful conversations.",
                content: `
                    <h2>First Message Principles</h2>
                    <ul>
                        <li>Reference something specific from their profile</li>
                        <li>Ask a question to invite response</li>
                        <li>Keep it relatively short (2-4 sentences)</li>
                        <li>Show genuine interest, not just compliments</li>
                    </ul>

                    <div class="example-box">
                        <div class="example-title">Good vs. Bad First Messages</div>
                        <p><strong>Bad:</strong> "Hey" / "Hi beautiful" / "What's up?"</p>
                        <p><strong>Good:</strong> "I noticed you're into photography! What do you most enjoy shooting? I've been trying to learn landscape photography."</p>
                    </div>

                    <h2>Keeping Conversation Going</h2>
                    <ul>
                        <li>Ask follow-up questions</li>
                        <li>Share relevant things about yourself</li>
                        <li>Look for commonalities to explore</li>
                        <li>Don't let it go on too long before meeting</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The Meeting Sweet Spot</div>
                        <p>After 5-10 solid message exchanges, suggest meeting in person. Too long online and you build unrealistic expectations.</p>
                    </div>
                `,
                takeaways: [
                    "Reference their profile specifically",
                    "Ask questions to invite engagement",
                    "Move toward meeting within 5-10 good exchanges"
                ]
            },
            {
                title: "Asking Someone Out",
                duration: "12 min",
                skill: "Initiative",
                intro: "Whether online or in person, asking someone out takes courage, {name}. Here's how to do it with confidence.",
                content: `
                    <h2>When to Ask</h2>
                    <p>Signs someone might be receptive:</p>
                    <ul>
                        <li>They seem to enjoy talking to you</li>
                        <li>Conversation flows naturally</li>
                        <li>They ask you questions back</li>
                        <li>They laugh at your jokes</li>
                        <li>Body language is open and engaged</li>
                    </ul>

                    <h2>The Direct Approach</h2>
                    <div class="example-box">
                        <div class="example-title">Clear, Simple Asks</div>
                        <ul>
                            <li>"Would you like to grab coffee sometime?"</li>
                            <li>"I'd love to continue this conversation over dinner. Are you free Saturday?"</li>
                            <li>"There's a great [activity] this weekend. Want to go together?"</li>
                        </ul>
                    </div>

                    <h2>Handling Their Response</h2>
                    <p><strong>If yes:</strong> Great! Make specific plans.</p>
                    <p><strong>If maybe/busy:</strong> Suggest an alternative time. If still vague, they may be politely declining.</p>
                    <p><strong>If no:</strong> "No worries! Nice talking to you." Exit gracefully.</p>

                    <div class="tip-box">
                        <div class="tip-box-title">Rejection Is Information</div>
                        <p>A 'no' doesn't mean you did anything wrong. It means you weren't compatible, and that's okay. Better to know early.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What should you do if someone says they're 'busy' without suggesting another time?",
                            options: ["Keep asking repeatedly", "Accept it as a polite no and move on", "Get upset with them", "Wait several months then try again"],
                            correct: 1,
                            explanation: "Being busy without offering an alternative is usually a polite way to decline. Respect this and redirect your energy elsewhere."
                        }
                    ]
                },
                takeaways: [
                    "Look for signs of interest before asking",
                    "Be direct and specific with your invitation",
                    "Handle rejection gracefully - it's information, not failure"
                ]
            },
            {
                title: "Planning First Dates",
                duration: "13 min",
                skill: "Date Planning",
                intro: "The first date sets the tone, {name}. Let's plan something that allows you both to shine.",
                content: `
                    <h2>First Date Principles</h2>
                    <ul>
                        <li><strong>Keep it short:</strong> 1-2 hours max. Coffee or drinks, not dinner.</li>
                        <li><strong>Keep it simple:</strong> Choose familiar, comfortable venues.</li>
                        <li><strong>Keep it conversational:</strong> Activities should allow talking.</li>
                        <li><strong>Keep it public:</strong> Meet in a public place for safety.</li>
                    </ul>

                    <h2>Good First Date Ideas</h2>
                    <div class="example-box">
                        <div class="example-title">Low-Pressure Options</div>
                        <ul>
                            <li>Coffee at a quiet cafe</li>
                            <li>Walk in a nice park or area</li>
                            <li>Casual drinks at a low-key bar</li>
                            <li>Ice cream or dessert</li>
                            <li>Visiting a market or bookstore</li>
                        </ul>
                    </div>

                    <h2>Planning Tips</h2>
                    <ul>
                        <li>Choose a place you know and feel comfortable</li>
                        <li>Have a backup option in case the first choice is closed/busy</li>
                        <li>Consider sensory factors (noise, lighting)</li>
                        <li>Confirm the day before</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The Built-In Exit</div>
                        <p>Coffee dates have a natural endpoint. If it's not going well, you can leave after one drink. If it's going great, you can suggest extending.</p>
                    </div>
                `,
                takeaways: [
                    "First dates should be short, simple, and conversational",
                    "Coffee or drinks are ideal - low pressure with easy exits",
                    "Choose familiar venues where you feel comfortable"
                ]
            },
            {
                title: "First Date Conversations",
                duration: "14 min",
                skill: "Dating Communication",
                intro: "You've got the date planned, {name}. Now let's prepare for the conversation itself.",
                content: `
                    <h2>Topics That Work</h2>
                    <ul>
                        <li>Their interests and hobbies</li>
                        <li>Travel experiences or dreams</li>
                        <li>What they do for fun</li>
                        <li>Funny or interesting stories</li>
                        <li>Shared interests you discovered</li>
                    </ul>

                    <h2>Topics to Avoid Early</h2>
                    <ul>
                        <li>Ex-partners and past relationships</li>
                        <li>Controversial political topics</li>
                        <li>Negative complaints about life</li>
                        <li>Marriage and children (too soon!)</li>
                        <li>Income and financial details</li>
                    </ul>

                    <h2>Conversation Balance</h2>
                    <p>Remember the ping-pong principle: share about yourself, then ask about them. Aim for roughly equal talking time.</p>

                    <div class="tip-box">
                        <div class="tip-box-title">Prepared Topics</div>
                        <p>It's okay to have a mental list of topics to bring up if conversation lulls. Think of 3-4 questions you can ask if needed.</p>
                    </div>

                    <h2>Showing Interest</h2>
                    <ul>
                        <li>Ask follow-up questions about their answers</li>
                        <li>Reference things they mentioned earlier</li>
                        <li>Show enthusiasm when you have things in common</li>
                        <li>Use active listening skills</li>
                    </ul>
                `,
                exercise: {
                    type: "text",
                    title: "Prepare Your Conversation Topics",
                    subtitle: "Create your backup topic list",
                    scenario: "Write 4 interesting questions you could ask on a first date that would tell you something meaningful about the person.",
                    placeholder: "1.\n\n2.\n\n3.\n\n4.",
                    hint: "Go beyond 'what do you do?' - think about questions that reveal personality and values"
                },
                takeaways: [
                    "Stick to positive, getting-to-know-you topics",
                    "Avoid heavy topics like exes, politics, and future commitment",
                    "Prepare backup topics in case conversation stalls"
                ]
            },
            {
                title: "Reading Dating Signals",
                duration: "12 min",
                skill: "Romantic Awareness",
                intro: "How do you know if a date is going well, {name}? Let's learn to read the signals in a dating context.",
                content: `
                    <h2>Positive Date Signals</h2>
                    <ul>
                        <li>They're leaning in and facing you</li>
                        <li>Lots of eye contact and smiling</li>
                        <li>They ask you questions</li>
                        <li>Time seems to fly by</li>
                        <li>They mention future activities together</li>
                        <li>They don't check their phone</li>
                        <li>They suggest extending the date</li>
                    </ul>

                    <h2>Warning Signs</h2>
                    <ul>
                        <li>Short, distracted answers</li>
                        <li>Looking around the room or at phone</li>
                        <li>Mentioning they have to leave soon (early)</li>
                        <li>Closed body language</li>
                        <li>No questions asked about you</li>
                    </ul>

                    <h2>End of Date Signals</h2>
                    <div class="example-box">
                        <div class="example-title">Interest Level Indicators</div>
                        <p><strong>High Interest:</strong> "This was really fun! We should do this again."</p>
                        <p><strong>Moderate:</strong> "This was nice, thanks for meeting up."</p>
                        <p><strong>Low:</strong> "Well, it was nice meeting you. Take care!"</p>
                    </div>

                    <div class="tip-box">
                        <div class="tip-box-title">Don't Overthink</div>
                        <p>Some people are harder to read than others. If you're unsure, the follow-up text will give you more information.</p>
                    </div>
                `,
                takeaways: [
                    "Look for engagement: questions, eye contact, leaning in",
                    "Note warning signs: distraction, short answers, closed body",
                    "End-of-date language often reveals their interest level"
                ]
            },
            {
                title: "After the First Date",
                duration: "11 min",
                skill: "Follow-Up",
                intro: "The date is over, {name}. What happens next can make or break a potential connection.",
                content: `
                    <h2>The Follow-Up Text</h2>
                    <p>Send a text within 24 hours if you enjoyed the date:</p>
                    <div class="example-box">
                        <div class="example-title">Good Follow-Up Examples</div>
                        <ul>
                            <li>"I had a really great time today! Would love to see you again."</li>
                            <li>"Thanks for meeting up - that was fun! The conversation about [topic] was really interesting."</li>
                        </ul>
                    </div>

                    <h2>Reading Their Response</h2>
                    <ul>
                        <li><strong>Enthusiastic + suggests plans:</strong> They're interested!</li>
                        <li><strong>Polite but vague:</strong> Might be unsure. Give it one more try.</li>
                        <li><strong>No response:</strong> They're not interested. Move on.</li>
                    </ul>

                    <h2>Planning the Second Date</h2>
                    <p>If there's mutual interest, suggest a specific second date:</p>
                    <ul>
                        <li>Reference something you discussed</li>
                        <li>Try a slightly longer activity</li>
                        <li>Keep building on what you learned about them</li>
                    </ul>

                    <div class="warning-box">
                        <div class="warning-box-title">Don't Play Games</div>
                        <p>Waiting days to text or trying to seem "cool" often backfires. If you liked them, say so. Authenticity beats strategy.</p>
                    </div>
                `,
                takeaways: [
                    "Text within 24 hours if you're interested",
                    "Be genuine - don't play games",
                    "Reference specific things from your conversation"
                ]
            },
            {
                title: "Handling Rejection Gracefully",
                duration: "11 min",
                skill: "Resilience",
                intro: "Rejection is part of dating, {name}. How you handle it determines whether it builds you up or tears you down.",
                content: `
                    <h2>Rejection Reframe</h2>
                    <p>Rejection means one of these things:</p>
                    <ul>
                        <li>You weren't compatible (most common)</li>
                        <li>The timing wasn't right for them</li>
                        <li>They weren't ready for dating</li>
                    </ul>
                    <p>It rarely means there's something wrong with you.</p>

                    <h2>Healthy Responses to Rejection</h2>
                    <ul>
                        <li>Accept it gracefully: "No worries, thanks for letting me know"</li>
                        <li>Allow yourself to feel disappointed briefly</li>
                        <li>Don't beg, argue, or ask why</li>
                        <li>Redirect your energy to other possibilities</li>
                    </ul>

                    <h2>Building Resilience</h2>
                    <p>Dating often involves many rejections before finding the right person. This is normal!</p>

                    <div class="tip-box">
                        <div class="tip-box-title">The Numbers Game</div>
                        <p>Think of dating like job hunting. You might apply to many positions before getting offers. Each "no" gets you closer to the right "yes."</p>
                    </div>

                    <div class="warning-box">
                        <div class="warning-box-title">What Never to Do</div>
                        <p>Never respond to rejection with anger, insults, or repeated contact. This is harassment and will never change their mind.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What's the healthiest response to rejection?",
                            options: ["Ask them to explain why", "Accept gracefully and move on", "Keep trying to convince them", "Get angry and tell them off"],
                            correct: 1,
                            explanation: "Accepting rejection gracefully shows maturity. 'No worries, thanks for letting me know' is a perfect response."
                        }
                    ]
                },
                takeaways: [
                    "Rejection usually means incompatibility, not personal failing",
                    "Accept gracefully without argument or pleading",
                    "Each rejection brings you closer to finding the right person"
                ]
            },
            {
                title: "Dating Safety",
                duration: "10 min",
                skill: "Personal Safety",
                intro: "Your safety comes first, {name}. Let's cover essential safety practices for dating.",
                content: `
                    <h2>First Date Safety Rules</h2>
                    <ul>
                        <li>Meet in a public place</li>
                        <li>Tell someone where you're going and who with</li>
                        <li>Arrange your own transportation</li>
                        <li>Keep your phone charged</li>
                        <li>Trust your instincts - if something feels off, leave</li>
                    </ul>

                    <h2>Red Flags to Watch For</h2>
                    <ul>
                        <li>Pressuring you to meet at their home</li>
                        <li>Getting angry when you set boundaries</li>
                        <li>Lying or major inconsistencies</li>
                        <li>Moving too fast physically</li>
                        <li>Isolating you from friends/family</li>
                    </ul>

                    <h2>Online Safety</h2>
                    <ul>
                        <li>Don't share your address or workplace early</li>
                        <li>Video chat before meeting if possible</li>
                        <li>Be wary of people who refuse to video chat</li>
                        <li>Research them online (but don't stalk!)</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The Check-In System</div>
                        <p>Arrange to text a friend at a certain time during the date. If they don't hear from you, they know to check in or call.</p>
                    </div>
                `,
                takeaways: [
                    "Always meet in public places first",
                    "Tell someone where you'll be",
                    "Trust your instincts if something feels wrong"
                ]
            },
            {
                title: "Dating Basics Assessment",
                duration: "12 min",
                skill: "Integration",
                intro: "You've completed the Dating Basics module, {name}! Let's review and prepare for deeper relationship skills.",
                content: `
                    <h2>Module 4 Recap</h2>
                    <ul>
                        <li>Understanding modern dating culture</li>
                        <li>Creating effective profiles</li>
                        <li>Starting online conversations</li>
                        <li>Asking someone out</li>
                        <li>Planning and having first dates</li>
                        <li>Reading dating signals</li>
                        <li>Following up after dates</li>
                        <li>Handling rejection</li>
                        <li>Dating safely</li>
                    </ul>

                    <h2>Key Mindsets</h2>
                    <ul>
                        <li>Dating is about finding compatibility, not winning approval</li>
                        <li>Rejection is information, not failure</li>
                        <li>Authenticity attracts the right people</li>
                        <li>Safety always comes first</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">What's Next</div>
                        <p>Module 5 focuses on building deeper emotional connections - the skills you need once you've found someone promising.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What's the ideal length for a first date?",
                            options: ["30 minutes", "1-2 hours", "4+ hours", "A full day"],
                            correct: 1,
                            explanation: "1-2 hours (like coffee) is ideal - long enough to connect, short enough that you can extend if it's going well or end gracefully if not."
                        },
                        {
                            question: "When should you send a follow-up text after a good date?",
                            options: ["Wait a week to seem cool", "Within 24 hours", "Only if they text first", "Never - wait for them"],
                            correct: 1,
                            explanation: "Within 24 hours shows genuine interest without playing games. If you enjoyed the date, say so!"
                        }
                    ]
                },
                takeaways: [
                    "You now have the foundational skills for dating",
                    "Practice builds confidence",
                    "Next module: deeper emotional connections"
                ]
            }
        ]
    },

    module5: {
        title: "Deeper Connections",
        badge: "Week 9-10",
        lessons: [
            {
                title: "Emotional Intimacy Basics",
                duration: "13 min",
                skill: "Emotional Connection",
                intro: "{name}, emotional intimacy is what transforms dating into a real relationship. Let's learn how to build genuine closeness.",
                content: `
                    <h2>What Is Emotional Intimacy?</h2>
                    <p>Emotional intimacy means feeling safe to be your true self with someone, sharing your inner world, and feeling understood.</p>

                    <h2>The Components</h2>
                    <ul>
                        <li><strong>Trust:</strong> Believing they won't hurt you with what you share</li>
                        <li><strong>Vulnerability:</strong> Willingness to show your real self</li>
                        <li><strong>Acceptance:</strong> Feeling loved despite imperfections</li>
                        <li><strong>Understanding:</strong> Feeling truly seen and heard</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">It Takes Time</div>
                        <p>Emotional intimacy builds gradually through many small moments of connection. Don't rush it.</p>
                    </div>
                `,
                takeaways: [
                    "Emotional intimacy = trust + vulnerability + acceptance + understanding",
                    "It builds gradually through consistent connection",
                    "Both people must participate for it to develop"
                ]
            },
            {
                title: "Sharing Your Inner World",
                duration: "14 min",
                skill: "Self-Disclosure",
                intro: "Opening up can feel scary, {name}. Let's learn how to share authentically while protecting yourself.",
                content: `
                    <h2>The Vulnerability Ladder</h2>
                    <p>Start with low-risk shares and gradually increase:</p>
                    <ol>
                        <li>Opinions and preferences</li>
                        <li>Past experiences and memories</li>
                        <li>Current feelings and concerns</li>
                        <li>Fears and insecurities</li>
                        <li>Dreams and deep hopes</li>
                    </ol>

                    <h2>How to Share</h2>
                    <ul>
                        <li>Use "I feel..." statements</li>
                        <li>Be specific rather than vague</li>
                        <li>Share the emotion, not just the event</li>
                        <li>Invite their response: "What do you think?"</li>
                    </ul>

                    <div class="example-box">
                        <div class="example-title">Surface vs. Deep Sharing</div>
                        <p><strong>Surface:</strong> "Work was stressful today."</p>
                        <p><strong>Deep:</strong> "I felt really anxious in the meeting today. I worry that my ideas aren't valued."</p>
                    </div>

                    <div class="warning-box">
                        <div class="warning-box-title">Watch for Reciprocity</div>
                        <p>If you're always the one sharing and they never open up, the intimacy isn't balanced. Healthy relationships have mutual vulnerability.</p>
                    </div>
                `,
                takeaways: [
                    "Use the vulnerability ladder - start small, build up",
                    "Share feelings, not just facts",
                    "Look for reciprocal openness"
                ]
            },
            {
                title: "Being a Safe Space",
                duration: "12 min",
                skill: "Emotional Support",
                intro: "Part of intimacy is being someone others can safely open up to, {name}. Here's how to create that safety.",
                content: `
                    <h2>Creating Emotional Safety</h2>
                    <ul>
                        <li>Listen without immediately trying to fix</li>
                        <li>Validate their feelings: "That makes sense"</li>
                        <li>Keep what they share confidential</li>
                        <li>Don't judge or criticize their emotions</li>
                        <li>Show you remember what they've shared</li>
                    </ul>

                    <h2>Responding to Vulnerability</h2>
                    <div class="example-box">
                        <div class="example-title">Helpful Responses</div>
                        <ul>
                            <li>"Thank you for telling me that"</li>
                            <li>"That sounds really difficult"</li>
                            <li>"I'm here for you"</li>
                            <li>"What do you need right now?"</li>
                        </ul>
                    </div>

                    <div class="warning-box">
                        <div class="warning-box-title">What NOT to Say</div>
                        <p>Avoid: "You shouldn't feel that way," "At least it's not worse," "Just get over it," or immediately sharing your own similar experience.</p>
                    </div>
                `,
                takeaways: [
                    "Listen without fixing",
                    "Validate emotions before offering solutions",
                    "Keep shared vulnerabilities confidential"
                ]
            },
            {
                title: "Navigating Difficult Conversations",
                duration: "15 min",
                skill: "Conflict Communication",
                intro: "Every relationship has difficult moments, {name}. How you handle them determines whether you grow closer or apart.",
                content: `
                    <h2>The Right Mindset</h2>
                    <p>Difficult conversations aren't battles to win - they're problems to solve together.</p>

                    <h2>The Framework</h2>
                    <ol>
                        <li><strong>Choose the right time:</strong> Not when either person is tired, hungry, or stressed</li>
                        <li><strong>Start softly:</strong> "I'd like to talk about something important to me"</li>
                        <li><strong>Use I statements:</strong> "I feel hurt when..." not "You always..."</li>
                        <li><strong>Be specific:</strong> One issue at a time, with concrete examples</li>
                        <li><strong>Listen to understand:</strong> Their perspective matters</li>
                        <li><strong>Find solutions together:</strong> What can you both do differently?</li>
                    </ol>

                    <div class="tip-box">
                        <div class="tip-box-title">Take Breaks If Needed</div>
                        <p>If emotions get too high, it's okay to say "I need a 20-minute break to calm down." Then actually come back.</p>
                    </div>
                `,
                quiz: {
                    questions: [
                        {
                            question: "What's the best way to start a difficult conversation?",
                            options: ["'We need to talk - you've been awful'", "'I'd like to discuss something important to me'", "'Why do you always do this?'", "Wait until you're both already upset"],
                            correct: 1,
                            explanation: "A soft start-up invites conversation without putting the other person on the defensive."
                        }
                    ]
                },
                takeaways: [
                    "Approach conflicts as problems to solve together",
                    "Use 'I' statements and specific examples",
                    "Take breaks if emotions get too high"
                ]
            },
            {
                title: "Understanding Your Partner's Needs",
                duration: "13 min",
                skill: "Empathy",
                intro: "{name}, everyone has different emotional needs. Learning your partner's helps you love them the way they need to be loved.",
                content: `
                    <h2>The 5 Love Languages</h2>
                    <p>Dr. Gary Chapman identified five ways people prefer to give and receive love:</p>
                    <ul>
                        <li><strong>Words of Affirmation:</strong> Compliments, verbal appreciation</li>
                        <li><strong>Acts of Service:</strong> Helpful actions, doing things for them</li>
                        <li><strong>Receiving Gifts:</strong> Thoughtful presents, symbolic tokens</li>
                        <li><strong>Quality Time:</strong> Undivided attention, being present</li>
                        <li><strong>Physical Touch:</strong> Hugs, holding hands, physical closeness</li>
                    </ul>

                    <h2>Discovering Their Language</h2>
                    <ul>
                        <li>Watch what they complain about (hints at what they need)</li>
                        <li>Notice how they express love (often their language)</li>
                        <li>Simply ask them what makes them feel loved</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Speak Their Language</div>
                        <p>Love them the way THEY feel loved, not the way YOU feel loved. Your languages might be different.</p>
                    </div>
                `,
                takeaways: [
                    "People have different love languages",
                    "Express love in the way they receive it best",
                    "Ask directly what makes them feel loved"
                ]
            },
            {
                title: "Building Trust Over Time",
                duration: "12 min",
                skill: "Reliability",
                intro: "Trust is the foundation of deep connection, {name}. It's built through consistent small actions.",
                content: `
                    <h2>Trust-Building Actions</h2>
                    <ul>
                        <li>Keep your promises, even small ones</li>
                        <li>Be consistent and predictable</li>
                        <li>Show up when you say you will</li>
                        <li>Tell the truth, even when it's hard</li>
                        <li>Respect their boundaries</li>
                        <li>Keep their secrets private</li>
                    </ul>

                    <h2>Trust-Breaking Actions</h2>
                    <ul>
                        <li>Breaking promises or commitments</li>
                        <li>Lying or hiding important things</li>
                        <li>Sharing their private information</li>
                        <li>Being unreliable or inconsistent</li>
                        <li>Dismissing their concerns</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Small Things Matter</div>
                        <p>Trust is built in small moments: texting when you said you would, remembering what they told you, following through on plans.</p>
                    </div>
                `,
                takeaways: [
                    "Trust builds through consistent small actions",
                    "Keep promises, even minor ones",
                    "Consistency matters more than grand gestures"
                ]
            },
            {
                title: "Maintaining Your Identity",
                duration: "11 min",
                skill: "Self-Preservation",
                intro: "Deep connection doesn't mean losing yourself, {name}. Healthy relationships include two whole individuals.",
                content: `
                    <h2>Why This Matters</h2>
                    <p>Losing yourself in a relationship leads to resentment, codependency, and an unhealthy dynamic.</p>

                    <h2>Maintaining Your Identity</h2>
                    <ul>
                        <li>Keep your own friendships and social life</li>
                        <li>Pursue your own hobbies and interests</li>
                        <li>Maintain your personal boundaries</li>
                        <li>Have opinions that might differ from theirs</li>
                        <li>Take time for yourself</li>
                    </ul>

                    <h2>Healthy Interdependence</h2>
                    <p>The goal is interdependence, not codependence:</p>
                    <ul>
                        <li><strong>Codependence:</strong> "I can't function without you"</li>
                        <li><strong>Independence:</strong> "I don't need anyone"</li>
                        <li><strong>Interdependence:</strong> "I choose to be with you while remaining myself"</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">The 70/30 Rule</div>
                        <p>Some suggest spending about 70% of free time together and 30% apart. Find what works for your relationship.</p>
                    </div>
                `,
                takeaways: [
                    "Keep your individual identity in relationships",
                    "Maintain friendships, hobbies, and personal time",
                    "Aim for interdependence, not codependence"
                ]
            },
            {
                title: "Expressing Appreciation",
                duration: "10 min",
                skill: "Gratitude",
                intro: "Never underestimate the power of appreciation, {name}. It's the fuel that keeps relationships thriving.",
                content: `
                    <h2>Why Appreciation Matters</h2>
                    <p>Research shows couples who express gratitude regularly are happier and stay together longer.</p>

                    <h2>How to Express Appreciation</h2>
                    <ul>
                        <li>Be specific: "I love how you always ask about my day"</li>
                        <li>Notice the small things they do</li>
                        <li>Say it out loud, don't assume they know</li>
                        <li>Express it in their love language</li>
                        <li>Make it regular, not just on special occasions</li>
                    </ul>

                    <div class="example-box">
                        <div class="example-title">Generic vs. Specific</div>
                        <p><strong>Generic:</strong> "Thanks for dinner"</p>
                        <p><strong>Specific:</strong> "Thank you for cooking tonight. I know you were tired, and it really meant a lot that you made my favorite meal."</p>
                    </div>
                `,
                takeaways: [
                    "Regular appreciation strengthens relationships",
                    "Be specific about what you appreciate",
                    "Don't assume they know - say it out loud"
                ]
            },
            {
                title: "When to Discuss the Future",
                duration: "12 min",
                skill: "Relationship Progression",
                intro: "At some point, {name}, you'll need to discuss where the relationship is going. Here's how to approach that conversation.",
                content: `
                    <h2>Timing Indicators</h2>
                    <p>Consider having "the talk" when:</p>
                    <ul>
                        <li>You've been seeing each other consistently (usually a few months)</li>
                        <li>You want clarity about exclusivity</li>
                        <li>You're developing stronger feelings</li>
                        <li>Life decisions are being affected</li>
                    </ul>

                    <h2>How to Start the Conversation</h2>
                    <div class="example-box">
                        <div class="example-title">Opening Lines</div>
                        <ul>
                            <li>"I've really been enjoying our time together. I'd love to know where you see this going."</li>
                            <li>"I wanted to check in about us. How are you feeling about our relationship?"</li>
                        </ul>
                    </div>

                    <h2>What to Discuss</h2>
                    <ul>
                        <li>Are you exclusive?</li>
                        <li>What are you each looking for?</li>
                        <li>What's the pace you're both comfortable with?</li>
                        <li>Any dealbreakers to know about?</li>
                    </ul>

                    <div class="warning-box">
                        <div class="warning-box-title">If You Want Different Things</div>
                        <p>It's better to know early if you're not aligned. Don't stay hoping they'll change their mind about wanting commitment/marriage/kids/etc.</p>
                    </div>
                `,
                takeaways: [
                    "Timing matters - wait until you've established connection",
                    "Be direct about what you're looking for",
                    "Misaligned expectations are better discovered early"
                ]
            },
            {
                title: "Deeper Connections Assessment",
                duration: "11 min",
                skill: "Integration",
                intro: "You've learned so much about building deeper connections, {name}. Let's review before moving to the final module.",
                content: `
                    <h2>Module 5 Recap</h2>
                    <ul>
                        <li>Building emotional intimacy gradually</li>
                        <li>Sharing vulnerably while staying safe</li>
                        <li>Creating emotional safety for your partner</li>
                        <li>Navigating difficult conversations</li>
                        <li>Understanding different love languages</li>
                        <li>Building trust through consistency</li>
                        <li>Maintaining your individual identity</li>
                        <li>Expressing appreciation regularly</li>
                        <li>Discussing relationship future</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Final Module Coming Up</div>
                        <p>Module 6 brings everything together into social confidence mastery - the skills to thrive in all your relationships.</p>
                    </div>
                `,
                exercise: {
                    type: "text",
                    title: "Relationship Reflection",
                    subtitle: "Consider your current or desired relationships",
                    scenario: "Think about a relationship you want to deepen (romantic or friendship). Write one specific way you could apply something from this module.",
                    placeholder: "Relationship:\n\nWhat I'll do differently:\n\nWhen I'll do it:",
                    hint: "Make it specific and actionable"
                },
                takeaways: [
                    "Deep connections require vulnerability, trust, and consistency",
                    "Both people must participate for intimacy to grow",
                    "These skills apply to all meaningful relationships"
                ]
            }
        ]
    },

    module6: {
        title: "Social Confidence Mastery",
        badge: "Week 11-12",
        lessons: [
            {
                title: "What Is Social Confidence?",
                duration: "12 min",
                skill: "Confidence Foundations",
                intro: "Welcome to the final module, {name}! Let's define what social confidence really means and how to cultivate it.",
                content: `
                    <h2>Confidence vs. Arrogance</h2>
                    <ul>
                        <li><strong>Confidence:</strong> "I have value and so do others"</li>
                        <li><strong>Arrogance:</strong> "I have value and others don't"</li>
                        <li><strong>Insecurity:</strong> "Others have value and I don't"</li>
                    </ul>

                    <h2>What Social Confidence Looks Like</h2>
                    <ul>
                        <li>Approaching people without excessive fear</li>
                        <li>Expressing your thoughts and opinions</li>
                        <li>Setting boundaries comfortably</li>
                        <li>Handling rejection without being devastated</li>
                        <li>Being authentic rather than performing</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Confidence Is a Skill</div>
                        <p>Social confidence isn't a personality trait you're born with - it's a skill you develop through practice and mindset shifts.</p>
                    </div>
                `,
                takeaways: [
                    "Confidence is believing you have value alongside others",
                    "It's a learnable skill, not an innate trait",
                    "Authentic confidence comes from self-acceptance"
                ]
            },
            {
                title: "Overcoming Social Anxiety",
                duration: "14 min",
                skill: "Anxiety Management",
                intro: "Many people experience social anxiety, {name}. Let's learn strategies to manage it effectively.",
                content: `
                    <h2>Understanding Social Anxiety</h2>
                    <p>Social anxiety is fear of judgment or embarrassment in social situations. It's very common and very manageable.</p>

                    <h2>Cognitive Strategies</h2>
                    <ul>
                        <li><strong>Challenge catastrophic thinking:</strong> "What's the worst that could actually happen?"</li>
                        <li><strong>Focus outward:</strong> Pay attention to others instead of your own anxiety</li>
                        <li><strong>Accept imperfection:</strong> You don't have to be perfect</li>
                        <li><strong>Question mind-reading:</strong> You don't know what others are thinking</li>
                    </ul>

                    <h2>Physical Strategies</h2>
                    <ul>
                        <li>Deep breathing before and during social situations</li>
                        <li>Progressive muscle relaxation</li>
                        <li>Grounding techniques (5-4-3-2-1 senses)</li>
                        <li>Reduce caffeine before social events</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Gradual Exposure</div>
                        <p>The best way to reduce social anxiety is gradual exposure. Start with small challenges and work up to bigger ones.</p>
                    </div>
                `,
                takeaways: [
                    "Social anxiety is common and manageable",
                    "Focus outward to reduce self-conscious thoughts",
                    "Gradual exposure is the most effective treatment"
                ]
            },
            {
                title: "Building Unshakeable Self-Worth",
                duration: "13 min",
                skill: "Self-Esteem",
                intro: "True confidence comes from within, {name}. Let's build a foundation of self-worth that doesn't depend on others' approval.",
                content: `
                    <h2>Internal vs. External Validation</h2>
                    <ul>
                        <li><strong>External:</strong> "I'm worthy because others approve of me"</li>
                        <li><strong>Internal:</strong> "I'm worthy because I exist and have value"</li>
                    </ul>

                    <h2>Building Internal Validation</h2>
                    <ul>
                        <li>Identify your values and live by them</li>
                        <li>Recognize your strengths and contributions</li>
                        <li>Practice self-compassion when you make mistakes</li>
                        <li>Set goals and acknowledge progress</li>
                        <li>Treat yourself as you'd treat a good friend</li>
                    </ul>

                    <h2>Self-Compassion Exercise</h2>
                    <p>When you're self-critical, try:</p>
                    <ol>
                        <li>Notice: "I'm being hard on myself"</li>
                        <li>Normalize: "Everyone struggles sometimes"</li>
                        <li>Kindness: "What would I say to a friend in this situation?"</li>
                    </ol>

                    <div class="tip-box">
                        <div class="tip-box-title">You Are Enough</div>
                        <p>Being on the autism spectrum doesn't make you less valuable. Your different perspective is an asset, not a deficit.</p>
                    </div>
                `,
                takeaways: [
                    "Build internal validation rather than seeking external approval",
                    "Practice self-compassion",
                    "Your worth isn't determined by others' opinions"
                ]
            },
            {
                title: "Assertiveness Skills",
                duration: "14 min",
                skill: "Self-Advocacy",
                intro: "{name}, assertiveness means expressing your needs clearly while respecting others. It's essential for healthy relationships.",
                content: `
                    <h2>Communication Styles</h2>
                    <ul>
                        <li><strong>Passive:</strong> Your needs don't matter (leads to resentment)</li>
                        <li><strong>Aggressive:</strong> Only your needs matter (damages relationships)</li>
                        <li><strong>Passive-Aggressive:</strong> Indirect expression (creates confusion)</li>
                        <li><strong>Assertive:</strong> Both our needs matter (healthy balance)</li>
                    </ul>

                    <h2>Assertive Communication Formula</h2>
                    <div class="example-box">
                        <div class="example-title">The Formula</div>
                        <ol>
                            <li>"When [specific situation]..."</li>
                            <li>"I feel [emotion]..."</li>
                            <li>"Because [reason]..."</li>
                            <li>"I would like [request]..."</li>
                        </ol>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example</div>
                        <p>"When you cancel our plans last minute, I feel disappointed because I've been looking forward to seeing you. I would like more notice if something comes up."</p>
                    </div>

                    <h2>Saying No</h2>
                    <p>You have the right to say no. Simple ways:</p>
                    <ul>
                        <li>"I can't, but thank you for thinking of me"</li>
                        <li>"That doesn't work for me"</li>
                        <li>"I have other commitments"</li>
                    </ul>
                `,
                quiz: {
                    questions: [
                        {
                            question: "Which communication style respects both your needs and others'?",
                            options: ["Passive", "Aggressive", "Assertive", "Passive-aggressive"],
                            correct: 2,
                            explanation: "Assertive communication expresses your needs clearly while respecting the other person's rights and feelings."
                        }
                    ]
                },
                takeaways: [
                    "Assertiveness respects both your needs and others'",
                    "Use the 'When... I feel... Because... I would like...' formula",
                    "It's okay to say no"
                ]
            },
            {
                title: "Handling Social Mistakes",
                duration: "11 min",
                skill: "Resilience",
                intro: "Everyone makes social mistakes, {name}. What matters is how you recover from them.",
                content: `
                    <h2>Common Reactions to Mistakes</h2>
                    <ul>
                        <li><strong>Unhealthy:</strong> Ruminating, avoiding similar situations forever, harsh self-criticism</li>
                        <li><strong>Healthy:</strong> Acknowledge, learn, move on</li>
                    </ul>

                    <h2>The Recovery Process</h2>
                    <ol>
                        <li><strong>Acknowledge:</strong> "That didn't go how I wanted"</li>
                        <li><strong>Assess:</strong> "Was it as bad as it feels?"</li>
                        <li><strong>Apologize if needed:</strong> Brief and sincere</li>
                        <li><strong>Learn:</strong> "What would I do differently?"</li>
                        <li><strong>Move on:</strong> Don't ruminate endlessly</li>
                    </ol>

                    <div class="tip-box">
                        <div class="tip-box-title">The Spotlight Effect</div>
                        <p>Research shows we vastly overestimate how much others notice our mistakes. Most people are too focused on themselves to remember your awkward moment.</p>
                    </div>

                    <h2>Helpful Self-Talk</h2>
                    <ul>
                        <li>"Everyone has awkward moments"</li>
                        <li>"This won't matter in a week"</li>
                        <li>"I'm learning and improving"</li>
                        <li>"I can handle discomfort"</li>
                    </ul>
                `,
                takeaways: [
                    "Social mistakes are universal and usually forgettable",
                    "Acknowledge, learn, and move on",
                    "The spotlight effect makes us overestimate others' attention"
                ]
            },
            {
                title: "Your Social Strengths",
                duration: "12 min",
                skill: "Strength Recognition",
                intro: "{name}, you have unique strengths that others don't. Let's identify and leverage them.",
                content: `
                    <h2>Common Autistic Strengths in Relationships</h2>
                    <ul>
                        <li><strong>Honesty:</strong> Direct communication, less game-playing</li>
                        <li><strong>Loyalty:</strong> Deep commitment to people you care about</li>
                        <li><strong>Passion:</strong> Enthusiasm about interests is attractive</li>
                        <li><strong>Attention to detail:</strong> Notice and remember things others miss</li>
                        <li><strong>Authenticity:</strong> What you see is what you get</li>
                        <li><strong>Deep thinking:</strong> Meaningful conversations</li>
                    </ul>

                    <h2>Finding Your People</h2>
                    <p>The right people will appreciate your authentic self:</p>
                    <ul>
                        <li>People who value honesty over social games</li>
                        <li>People who share your interests</li>
                        <li>People who appreciate depth over small talk</li>
                        <li>People who respect your needs</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Your Differences Are Features</div>
                        <p>Don't try to mask who you are. The right relationships happen when you find people who appreciate you as you are.</p>
                    </div>
                `,
                exercise: {
                    type: "text",
                    title: "Identify Your Strengths",
                    subtitle: "Recognize what you bring to relationships",
                    scenario: "List 3 social/relationship strengths you have. For each, write one example of how it's helped you or could help you.",
                    placeholder: "Strength 1:\nExample:\n\nStrength 2:\nExample:\n\nStrength 3:\nExample:",
                    hint: "Think about feedback you've received or moments you felt proud"
                },
                takeaways: [
                    "Autistic traits include many relationship strengths",
                    "Find people who appreciate authenticity",
                    "Your differences are features, not bugs"
                ]
            },
            {
                title: "Creating Your Social Life",
                duration: "13 min",
                skill: "Life Design",
                intro: "You get to design your social life, {name}. Let's create one that works for your needs.",
                content: `
                    <h2>Designing for Your Needs</h2>
                    <p>Consider:</p>
                    <ul>
                        <li>How much social time energizes vs. drains you?</li>
                        <li>What types of interactions do you enjoy most?</li>
                        <li>What environments work best for you?</li>
                        <li>What's your ideal balance of alone time vs. social time?</li>
                    </ul>

                    <h2>Quality Over Quantity</h2>
                    <p>You don't need dozens of friends. Research shows:</p>
                    <ul>
                        <li>3-5 close friends is typical and healthy</li>
                        <li>Deep connections matter more than many shallow ones</li>
                        <li>One great relationship beats ten mediocre ones</li>
                    </ul>

                    <h2>Building Your Social Infrastructure</h2>
                    <ul>
                        <li>Regular activities where you see the same people</li>
                        <li>One or two close friends you can rely on</li>
                        <li>Community around shared interests</li>
                        <li>Planned social time that respects your energy</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Respect Your Limits</div>
                        <p>You don't have to socialize like neurotypical people do. Design a social life that fits YOUR needs, not what others expect.</p>
                    </div>
                `,
                takeaways: [
                    "Design your social life for your needs",
                    "Quality matters more than quantity",
                    "Respect your energy limits"
                ]
            },
            {
                title: "Long-Term Relationship Success",
                duration: "12 min",
                skill: "Relationship Maintenance",
                intro: "Let's talk about keeping relationships thriving over the long term, {name}.",
                content: `
                    <h2>What Makes Relationships Last</h2>
                    <ul>
                        <li><strong>Continued effort:</strong> Never stop dating each other</li>
                        <li><strong>Communication:</strong> Keep talking about needs and feelings</li>
                        <li><strong>Appreciation:</strong> Express gratitude regularly</li>
                        <li><strong>Growth:</strong> Support each other's development</li>
                        <li><strong>Repair:</strong> Address issues quickly and kindly</li>
                    </ul>

                    <h2>Common Long-Term Challenges</h2>
                    <ul>
                        <li>Taking each other for granted</li>
                        <li>Letting resentments build</li>
                        <li>Forgetting to prioritize the relationship</li>
                        <li>Growing apart instead of together</li>
                    </ul>

                    <h2>Proactive Relationship Care</h2>
                    <ul>
                        <li>Regular check-ins: "How are we doing?"</li>
                        <li>Scheduled quality time</li>
                        <li>Trying new things together</li>
                        <li>Supporting individual growth</li>
                        <li>Celebrating milestones and wins</li>
                    </ul>
                `,
                takeaways: [
                    "Long-term relationships require ongoing effort",
                    "Address issues before they become resentments",
                    "Keep dating each other, even years in"
                ]
            },
            {
                title: "Your Journey Forward",
                duration: "10 min",
                skill: "Integration",
                intro: "You've come so far, {name}. Let's reflect on your journey and plan your continued growth.",
                content: `
                    <h2>What You've Learned</h2>
                    <ul>
                        <li>Module 1: Conversation fundamentals</li>
                        <li>Module 2: Reading social cues</li>
                        <li>Module 3: Building friendships</li>
                        <li>Module 4: Dating basics</li>
                        <li>Module 5: Deeper connections</li>
                        <li>Module 6: Social confidence mastery</li>
                    </ul>

                    <h2>Key Principles to Remember</h2>
                    <ul>
                        <li>Skills improve with practice</li>
                        <li>Rejection is information, not failure</li>
                        <li>Authenticity attracts compatible people</li>
                        <li>Your differences are strengths</li>
                        <li>Quality connections matter most</li>
                    </ul>

                    <h2>Continuing Your Growth</h2>
                    <ul>
                        <li>Practice one skill at a time</li>
                        <li>Seek feedback from trusted people</li>
                        <li>Celebrate small wins</li>
                        <li>Be patient with yourself</li>
                        <li>Return to these lessons when needed</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">You've Got This</div>
                        <p>The fact that you completed this program shows incredible dedication to your growth. That commitment will serve you well in all your relationships.</p>
                    </div>
                `,
                takeaways: [
                    "You've built a strong foundation of social skills",
                    "Continue practicing in real situations",
                    "Be patient and celebrate your progress"
                ]
            },
            {
                title: "Program Graduation",
                duration: "8 min",
                skill: "Celebration",
                intro: "Congratulations, {name}! You've completed the entire Spectrum Connect program. Let's celebrate and set intentions for the future.",
                content: `
                    <h2>You Did It!</h2>
                    <p>Completing this 12-week program is a significant achievement. You've invested time and effort in building skills that will benefit you for life.</p>

                    <h2>Your Accomplishments</h2>
                    <ul>
                        <li>Learned conversation fundamentals</li>
                        <li>Developed social cue reading abilities</li>
                        <li>Built friendship-making skills</li>
                        <li>Mastered dating basics</li>
                        <li>Understood deeper emotional connection</li>
                        <li>Cultivated lasting social confidence</li>
                    </ul>

                    <h2>What's Next</h2>
                    <ul>
                        <li>Practice these skills in real life</li>
                        <li>Return to specific lessons when needed</li>
                        <li>Join the Spectrum Connect community</li>
                        <li>Use AI Practice for ongoing support</li>
                        <li>Share your journey with others</li>
                    </ul>

                    <div class="tip-box">
                        <div class="tip-box-title">Remember</div>
                        <p>Social skills are a lifelong journey, not a destination. Keep learning, keep practicing, and keep being authentically you. The right people will appreciate exactly who you are.</p>
                    </div>
                `,
                exercise: {
                    type: "text",
                    title: "Your Graduation Commitment",
                    subtitle: "Set intentions for the future",
                    scenario: "Write down: 1) One skill you'll focus on practicing, 2) One social goal for the next month, 3) How you'll celebrate this accomplishment.",
                    placeholder: "Skill I'll practice:\n\nMy social goal:\n\nHow I'll celebrate:",
                    hint: "Make your goal specific and achievable"
                },
                reflection: [
                    "What was the most valuable thing you learned in this program?",
                    "How has your confidence changed since you started?",
                    "What would you tell someone just starting this journey?"
                ],
                takeaways: [
                    "You've completed a comprehensive social skills program",
                    "These skills will continue to develop with practice",
                    "You have the tools for meaningful relationships"
                ]
            }
        ]
    }
};
