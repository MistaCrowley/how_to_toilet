import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowDown, AlertCircle, CheckCircle2 } from 'lucide-react';
import { User } from 'lucide-react';

export function WipingDiagram() {
  return (
    <Card className="bg-blue-50 border-2 border-blue-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-900 text-2xl">
          <CheckCircle2 className="size-8" />
          Visual Guide: Proper Wiping Technique
        </CardTitle>
        <p className="text-blue-700 mt-2">
          Following proper technique ensures hygiene and prevents health issues
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sitting Position Diagram */}
          <div className="bg-white rounded-lg p-6 border-2 border-blue-200">
            <h3 className="font-bold text-lg mb-4 text-blue-900">Step-by-Step Process</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0 font-bold">
                  1
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Remain Seated</p>
                  <p className="text-sm text-gray-600">Stay seated while reaching for toilet paper. Leaning slightly forward or to one side provides better access.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0 font-bold">
                  2
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Prepare Tissue</p>
                  <p className="text-sm text-gray-600">Fold or bunch toilet paper to create adequate thickness (3-4 layers minimum). This prevents breakthrough.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0 font-bold">
                  3
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Reach Behind or Between</p>
                  <p className="text-sm text-gray-600">Reach behind your back or between your legs - whichever is more comfortable for you.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0 font-bold">
                  4
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Wipe Front to Back</p>
                  <p className="text-sm text-gray-600">Always wipe from front (genital area) toward back (toward spine). NEVER back to front, especially for women.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0 font-bold">
                  5
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Use Gentle Pressure</p>
                  <p className="text-sm text-gray-600">Apply gentle, firm pressure. Pat and wipe - don't scrub aggressively as this can cause irritation.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0 font-bold">
                  6
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Repeat Until Clean</p>
                  <p className="text-sm text-gray-600">Use fresh tissue each time. Continue wiping until the tissue comes away clean. Typically requires 3-5 wipes.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Directional Visual */}
          <div className="bg-white rounded-lg p-6 border-2 border-blue-200">
            <h3 className="font-bold text-lg mb-4 text-blue-900">Directional Guide</h3>
            
            {/* Simplified Diagram */}
            <div className="bg-gradient-to-b from-blue-100 to-blue-50 rounded-lg p-8 mb-4 relative">
              <div className="text-center mb-6">
                <p className="text-sm font-semibold text-blue-900 mb-2">Wiping Direction (Side View)</p>
              </div>
              
              {/* Visual representation */}
              <div className="relative h-64 flex items-center justify-center">
                <div className="relative">
                  {/* Seated position indicator */}
                  <div className="absolute left-1/2 top-0 transform -translate-x-1/2">
                    <div className="bg-blue-300 rounded-full w-16 h-16 flex items-center justify-center text-xs font-bold text-blue-900">
                      FRONT
                    </div>
                  </div>
                  
                  {/* Arrow showing direction */}
                  <div className="absolute left-1/2 top-20 transform -translate-x-1/2">
                    <ArrowDown className="size-16 text-green-600" strokeWidth={3} />
                    <ArrowDown className="size-16 text-green-600 mt-2" strokeWidth={3} />
                    <ArrowDown className="size-16 text-green-600 mt-2" strokeWidth={3} />
                  </div>
                  
                  {/* Back indicator */}
                  <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2">
                    <div className="bg-blue-300 rounded-full w-16 h-16 flex items-center justify-center text-xs font-bold text-blue-900">
                      BACK
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 bg-green-100 border-2 border-green-400 rounded p-3">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="size-5 text-green-700" />
                  <p className="font-bold text-green-900 text-sm">CORRECT: Front → Back</p>
                </div>
                <p className="text-xs text-green-800 ml-7">
                  This direction prevents bacteria from spreading to sensitive areas
                </p>
              </div>
            </div>

            {/* Wrong direction warning */}
            <div className="bg-red-100 border-2 border-red-400 rounded p-3 mb-4">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="size-5 text-red-700" />
                <p className="font-bold text-red-900 text-sm">INCORRECT: Back → Front</p>
              </div>
              <p className="text-xs text-red-800 ml-7">
                Never wipe backward! This can cause urinary tract infections and other health issues, especially for women.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Tips */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h4 className="font-bold text-purple-900 mb-2 flex items-center gap-2">
              <CheckCircle2 className="size-5" />
              For Women
            </h4>
            <ul className="text-sm text-purple-800 space-y-1">
              <li>• Front-to-back is CRITICAL</li>
              <li>• Prevents UTIs and infections</li>
              <li>• Wipe vaginal area separately if needed</li>
              <li>• Pat dry, don't rub aggressively</li>
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-bold text-green-900 mb-2 flex items-center gap-2">
              <CheckCircle2 className="size-5" />
              For Men
            </h4>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• Front-to-back is still recommended</li>
              <li>• Ensures complete cleanliness</li>
              <li>• Prevents residue and odor</li>
              <li>• Use enough paper for thoroughness</li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h4 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
              <CheckCircle2 className="size-5" />
              Alternative Methods
            </h4>
            <ul className="text-sm text-amber-800 space-y-1">
              <li>• Bidet: front-to-back spray</li>
              <li>• Wet wipes: gentler option</li>
              <li>• Pat dry with tissue after</li>
              <li>• Combination for best results</li>
            </ul>
          </div>
        </div>

        {/* Important Note */}
        <div className="mt-6 bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-lg p-6">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
            <AlertCircle className="size-6" />
            Why Direction Matters
          </h4>
          <p className="text-blue-100 text-sm leading-relaxed">
            Wiping from front to back prevents fecal bacteria from entering the urethra (urinary opening) or vagina. 
            This is especially important for women due to shorter urethral length, but it's a good practice for everyone. 
            Following proper technique significantly reduces the risk of urinary tract infections, yeast infections, 
            and other bacterial infections. Always prioritize hygiene over speed.
          </p>
        </div>

        {/* Adaptive Techniques for Quadriplegia */}
        <div className="mt-6 bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-300 rounded-lg p-6">
          <h4 className="font-bold text-xl mb-3 flex items-center gap-2 text-teal-900">
            <User className="size-7" />
            Adaptive Techniques for People with Quadriplegia
          </h4>
          <p className="text-teal-800 mb-4 text-sm">
            Individuals with quadriplegia (limited or no use of arms and legs) require adaptive solutions for toilet hygiene. Here are practical approaches:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-5 border-2 border-teal-200">
              <h5 className="font-bold text-teal-900 mb-3 flex items-center gap-2">
                <CheckCircle2 className="size-5" />
                Personal Care Assistant (PCA)
              </h5>
              <p className="text-sm text-gray-700 mb-2">
                Most common and effective solution:
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Trained caregiver provides hands-on assistance</li>
                <li>• Maintains dignity through professional, respectful care</li>
                <li>• Ensures thorough hygiene and proper technique</li>
                <li>• Can assist with clothing adjustment and positioning</li>
                <li>• Available for home, work, and public facilities</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-5 border-2 border-teal-200">
              <h5 className="font-bold text-teal-900 mb-3 flex items-center gap-2">
                <CheckCircle2 className="size-5" />
                Bidet & Bidet Toilet Systems
              </h5>
              <p className="text-sm text-gray-700 mb-2">
                Technology-based independence solution:
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Automated water spray cleans without hand use</li>
                <li>• Some models have remote controls or voice activation</li>
                <li>• Built-in air dryers eliminate need for toweling</li>
                <li>• Adjustable pressure and position settings</li>
                <li>• Can provide independence with minimal assistance</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-5 border-2 border-teal-200">
              <h5 className="font-bold text-teal-900 mb-3 flex items-center gap-2">
                <CheckCircle2 className="size-5" />
                Adaptive Wiping Tools
              </h5>
              <p className="text-sm text-gray-700 mb-2">
                For those with limited hand function:
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Extended-reach wiping aids with ergonomic grips</li>
                <li>• Tools that hold toilet paper or pre-moistened wipes</li>
                <li>• May require some upper body mobility or strength</li>
                <li>• Occupational therapist can recommend best options</li>
                <li>• Practice and training needed for effective use</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-5 border-2 border-teal-200">
              <h5 className="font-bold text-teal-900 mb-3 flex items-center gap-2">
                <CheckCircle2 className="size-5" />
                Smart Toilet Technology
              </h5>
              <p className="text-sm text-gray-700 mb-2">
                Advanced automated systems:
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Fully automated cleaning and drying cycles</li>
                <li>• Controlled via app, remote, or voice commands</li>
                <li>• Some models include lift/positioning features</li>
                <li>• Higher cost but maximum independence</li>
                <li>• Popular in accessible home modifications</li>
              </ul>
            </div>
          </div>

          <div className="mt-4 bg-teal-600 text-white rounded-lg p-5">
            <h5 className="font-bold mb-2 flex items-center gap-2">
              <AlertCircle className="size-5" />
              Important Resources & Considerations
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold mb-1">Professional Guidance</p>
                <p className="text-teal-100">
                  Consult with occupational therapists who specialize in adaptive techniques and can recommend personalized solutions based on your specific level of injury and capabilities.
                </p>
              </div>
              <div>
                <p className="font-semibold mb-1">Dignity & Independence</p>
                <p className="text-teal-100">
                  Every solution should prioritize both hygiene and personal dignity. The goal is maximum independence while ensuring proper care.
                </p>
              </div>
              <div>
                <p className="font-semibold mb-1">Bowel Management Programs</p>
                <p className="text-teal-100">
                  Many individuals with quadriplegia follow scheduled bowel management programs that help maintain regularity and reduce emergency situations.
                </p>
              </div>
              <div>
                <p className="font-semibold mb-1">Public Accessibility</p>
                <p className="text-teal-100">
                  Look for accessible restrooms with adequate space for caregivers, transfer equipment, and adaptive features. Always plan ahead when traveling.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 bg-white border-2 border-teal-300 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Note:</span> Toilet hygiene for people with quadriplegia is a normal part of comprehensive care. 
              Healthcare providers, occupational therapists, and disability support organizations can provide detailed guidance tailored to individual needs and living situations.
            </p>
          </div>

          {/* Example Conversation */}
          <div className="mt-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-300 rounded-lg p-5">
            <h5 className="font-bold text-lg mb-3 text-indigo-900">
              Example: Typical Conversation with Personal Care Assistant
            </h5>
            <p className="text-sm text-indigo-800 mb-4">
              Here's a realistic example showing the professional yet comfortable relationship between a client and their PCA:
            </p>
            
            <div className="bg-white rounded-lg p-5 border border-indigo-200 space-y-4">
              <div className="flex gap-3">
                <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">YOU</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Ay yo, Vinny, I gotta go. Can we head to the bathroom?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">PCA</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Yeah, no problem. Lemme finish this real quick and we'll get you situated. Give me like two minutes, aight?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">YOU</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Yeah, that's cool. Not an emergency or nuttin'."
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-300 pt-3 text-center text-xs text-gray-500">
                [ A few minutes later, in the bathroom ]
              </div>

              <div className="flex gap-3">
                <div className="bg-green-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">PCA</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Alright, here we go. I got ya. Nice and easy."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">YOU</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Thanks, man. You're solid."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">PCA</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Fuhgeddaboudit. You good? Comfortable?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">YOU</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Yeah, I'm good. Just gimme a minute here."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">PCA</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Take ya time. I'm right outside if ya need me. Just holla."
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-300 pt-3 text-center text-xs text-gray-500">
                [ A few minutes later ]
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">YOU</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Yo, I'm ready!"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">PCA</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Alright, comin' in. Let's get you cleaned up. Front to back, like always."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">YOU</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "You remembuh that time we went to that restaurant in Bensonhoist and they didn't have no accessible bathroom?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">PCA</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Oh my gawd, don't even remind me. That was ridiculous. The ownuh was like 'We got a bathroom' and it was the size of a broom closet. We hadda go to that Starbucks down the block."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">YOU</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Yeah, but at least the coffee was good. Silver lining, right?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">PCA</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Ha! Always lookin' on the bright side. Alright, almost done here. Lemme just make sure everything's good... Perfect. You're all set."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">YOU</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Thanks, bro. What would I do without ya?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">PCA</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Ah, you'd figure it out. But I'm here, so you don't gotta. Let's get ya washed up and back to whatevuh youse was doin'. Knicks game is on at three, right?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">YOU</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Yeah! They're playin' the Celtics. Should be a good one."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">PCA</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Oh, we gotta watch that. Aight, let's get you transferred back. Ready?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">YOU</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Yeah, let's do it."
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-indigo-100 border border-indigo-300 rounded p-4">
              <p className="text-sm text-indigo-900">
                <span className="font-semibold">Key Takeaways from This Interaction:</span>
              </p>
              <ul className="text-sm text-indigo-800 mt-2 space-y-1">
                <li>• <strong>Professional but relaxed:</strong> The PCA maintains professionalism while being personable and comfortable</li>
                <li>• <strong>Clear communication:</strong> Both parties communicate needs and status clearly</li>
                <li>• <strong>Privacy respected:</strong> The PCA steps out when possible to provide privacy</li>
                <li>• <strong>Proper technique mentioned:</strong> "Front to back, like always" shows consistent hygiene protocol</li>
                <li>• <strong>Natural relationship:</strong> Casual conversation helps normalize the care routine</li>
                <li>• <strong>Planning ahead:</strong> They discuss past accessibility challenges, showing importance of preparation</li>
              </ul>
            </div>
          </div>

          {/* Emergency: Fallen Into Toilet */}
          <div className="mt-4 bg-gradient-to-r from-red-50 to-orange-50 border-4 border-red-500 rounded-lg p-5">
            <h5 className="font-bold text-xl mb-3 text-red-900 flex items-center gap-2">
              <AlertCircle className="size-8" />
              EMERGENCY GUIDE: Fallen Into Toilet Bowl (PCA Not Available)
            </h5>
            <p className="text-red-800 mb-4 text-sm font-semibold">
              This is a serious emergency situation. Here's what to do if you're a quadriplegic who has fallen into the toilet, water is overflowing, and you're alone:
            </p>

            <div className="bg-white rounded-lg p-5 border-2 border-red-300 mb-4">
              <h6 className="font-bold text-red-900 mb-3 text-lg">IMMEDIATE ACTIONS (Priority Order):</h6>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 bg-red-100 p-3 rounded">
                  <div className="bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold text-lg">
                    1
                  </div>
                  <div>
                    <p className="font-bold text-red-900 text-base">CALL FOR HELP IMMEDIATELY</p>
                    <ul className="text-sm text-gray-800 mt-1 space-y-1">
                      <li>• <strong>YELL LOUD:</strong> "HELP! EMERGENCY! I NEED HELP IN HERE!"</li>
                      <li>• Keep yelling - people need to know this is serious</li>
                      <li>• Don't worry about dignity right now - your safety is what matters</li>
                      <li>• Yell loudly enough for people outside the bathroom to hear</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-orange-100 p-3 rounded">
                  <div className="bg-orange-600 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold text-lg">
                    2
                  </div>
                  <div>
                    <p className="font-bold text-orange-900 text-base">PROTECT YOUR AIRWAY</p>
                    <ul className="text-sm text-gray-800 mt-1 space-y-1">
                      <li>• <strong>CRITICAL:</strong> Keep your head above water at all costs</li>
                      <li>• Try to position your face away from the water flow</li>
                      <li>• If you can use any neck/head movement, tilt back to keep nose/mouth clear</li>
                      <li>• This is your #1 priority - drowning risk is real</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-yellow-100 p-3 rounded">
                  <div className="bg-yellow-600 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold text-lg">
                    3
                  </div>
                  <div>
                    <p className="font-bold text-yellow-900 text-base">USE ANY DEVICE YOU HAVE</p>
                    <ul className="text-sm text-gray-800 mt-1 space-y-1">
                      <li>• <strong>Phone:</strong> If you have a phone on you or nearby, use voice commands to call 911</li>
                      <li>• <strong>Emergency button:</strong> Press any medical alert button you're wearing</li>
                      <li>• <strong>Smart watch:</strong> Use voice activation to call emergency contacts</li>
                      <li>• Say: "Hey Siri/Google, call 911" or "call [PCA name]"</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-blue-100 p-3 rounded">
                  <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold text-lg">
                    4
                  </div>
                  <div>
                    <p className="font-bold text-blue-900 text-base">ABOUT THE DOGS BARKING</p>
                    <ul className="text-sm text-gray-800 mt-1 space-y-1">
                      <li>• Dogs barking outside means people are nearby - GOOD NEWS</li>
                      <li>• The dogs may actually help alert people that something is wrong</li>
                      <li>• Keep yelling for help - dog owners may investigate the commotion</li>
                      <li>• Don't worry about the dogs right now - focus on getting human help</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-green-100 p-3 rounded">
                  <div className="bg-green-600 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold text-lg">
                    5
                  </div>
                  <div>
                    <p className="font-bold text-green-900 text-base">MAKE NOISE TO ATTRACT ATTENTION</p>
                    <ul className="text-sm text-gray-800 mt-1 space-y-1">
                      <li>• Kick the stall door if you have any leg movement</li>
                      <li>• Bang against the toilet or walls with any part of your body you can move</li>
                      <li>• Keep making continuous noise - banging, yelling, anything</li>
                      <li>• The goal is to make it impossible for people to ignore</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-purple-100 p-3 rounded">
                  <div className="bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold text-lg">
                    6
                  </div>
                  <div>
                    <p className="font-bold text-purple-900 text-base">WHEN SOMEONE RESPONDS</p>
                    <ul className="text-sm text-gray-800 mt-1 space-y-1">
                      <li>• Tell them: "I'm disabled and stuck in the toilet. Call 911 NOW!"</li>
                      <li>• Ask them to turn off the water if possible (valve near the toilet base)</li>
                      <li>• Give them your PCA's phone number if you know it</li>
                      <li>• Tell them to stay with you and keep talking until help arrives</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-gray-800 to-gray-700 text-white rounded-lg p-5 mb-4">
              <h6 className="font-bold mb-3 flex items-center gap-2">
                <AlertCircle className="size-6" />
                WHY THIS IS A SERIOUS EMERGENCY
              </h6>
              <ul className="text-sm space-y-2">
                <li>• <strong>Drowning risk:</strong> Even shallow water can be deadly if you can't lift your head</li>
                <li>• <strong>Hypothermia:</strong> Prolonged exposure to water can cause dangerous body temperature drop</li>
                <li>• <strong>Aspiration:</strong> Water entering your lungs can cause serious respiratory problems</li>
                <li>• <strong>Injury:</strong> The fall itself may have caused injuries that need immediate medical attention</li>
                <li>• <strong>Infection risk:</strong> Toilet water exposure requires medical evaluation</li>
              </ul>
            </div>

            <div className="bg-teal-100 border-2 border-teal-400 rounded-lg p-4 mb-4">
              <h6 className="font-bold text-teal-900 mb-2">PREVENTION: How to Avoid This Situation</h6>
              <ul className="text-sm text-teal-900 space-y-1">
                <li>• <strong>Never use the toilet without your PCA present</strong> if you require assistance for transfers</li>
                <li>• Use proper transfer equipment (transfer boards, lifts) every single time</li>
                <li>• Install grab bars and safety rails in all bathrooms you use regularly</li>
                <li>• Always wear a medical alert device with emergency call capability</li>
                <li>• Keep your phone in a waterproof case within reach at all times</li>
                <li>• Consider a raised toilet seat with armrests for added stability</li>
                <li>• Brief all PCAs and family members on proper transfer techniques</li>
                <li>• In public restrooms, use accessible stalls with adequate space and safety features</li>
              </ul>
            </div>

            <div className="bg-red-600 text-white rounded-lg p-4">
              <p className="font-bold text-lg mb-2">⚠️ REMEMBER:</p>
              <p className="text-sm">
                This situation is life-threatening. Do not be embarrassed. Do not worry about making a scene. 
                Your life is more important than anyone's comfort. YELL, SCREAM, and make as much noise as 
                possible until someone helps you. Emergency responders deal with situations like this regularly - 
                they are trained professionals who will help you with dignity and respect.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}