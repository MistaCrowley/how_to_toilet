import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  User, 
  ArrowDown, 
  Droplets, 
  Wind, 
  CheckCircle2,
  AlertCircle,
  Shirt,
  ScrollText,
  ArrowUp,
  Sparkles
} from 'lucide-react';
import { WipingDiagram } from './WipingDiagram';
import { InteractiveWipingDemo } from './InteractiveWipingDemo';
import { UpperDeckerDemographics } from './UpperDeckerDemographics';

interface Step {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export function ToiletUsageDiagram() {
  const steps: Step[] = [
    {
      number: 1,
      title: 'Enter & Close Door',
      description: 'Enter the bathroom and lock the door for privacy. Ensure you have a moment of peace without interruptions.',
      icon: <User className="size-8" />,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      number: 2,
      title: 'Check Supplies',
      description: 'Before proceeding, check that there is toilet paper available. Also check if the toilet appears clean and ready to use.',
      icon: <ScrollText className="size-8" />,
      color: 'bg-rose-100 text-rose-600'
    },
    {
      number: 3,
      title: 'Lift Seat (if needed)',
      description: 'Men should lift the seat for urination. Keep it down for sitting. Some toilets have dual flush buttons - familiarize yourself with them.',
      icon: <ArrowDown className="size-8" />,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      number: 4,
      title: 'Lower Clothing',
      description: 'Lower your pants, underwear, or other clothing to a comfortable level. For sitting: lower to ankles or knees. Make sure clothing won\'t touch the floor or toilet.',
      icon: <Shirt className="size-8" />,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      number: 5,
      title: 'Position Yourself',
      description: 'Sit down completely on the toilet seat, ensuring you\'re centered and comfortable. For standing: position yourself at an appropriate distance from the toilet.',
      icon: <User className="size-8" />,
      color: 'bg-green-100 text-green-600'
    },
    {
      number: 6,
      title: 'Use Toilet',
      description: 'Relax and take your time. Don\'t strain or rush. Allow your body to naturally complete the process. Breathe normally and stay relaxed.',
      icon: <CheckCircle2 className="size-8" />,
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      number: 7,
      title: 'Clean Yourself',
      description: 'Reach for toilet paper while still seated. Use adequate toilet paper, folding or bunching it. Wipe from front to back (especially important for women). Repeat until clean.',
      icon: <ScrollText className="size-8" />,
      color: 'bg-cyan-100 text-cyan-600'
    },
    {
      number: 8,
      title: 'Dispose of Paper',
      description: 'Place used toilet paper directly into the toilet bowl. Do not throw it on the floor or in a waste basket unless signs indicate otherwise.',
      icon: <Droplets className="size-8" />,
      color: 'bg-teal-100 text-teal-600'
    },
    {
      number: 9,
      title: 'Stand Up Carefully',
      description: 'Stand up slowly and carefully from the toilet. Look back to check that everything went into the bowl properly.',
      icon: <ArrowUp className="size-8" />,
      color: 'bg-violet-100 text-violet-600'
    },
    {
      number: 10,
      title: 'Adjust Clothing',
      description: 'Pull up your underwear and pants. Fasten buttons, zippers, or belts. Make sure everything is properly adjusted and comfortable before moving on.',
      icon: <Shirt className="size-8" />,
      color: 'bg-fuchsia-100 text-fuchsia-600'
    },
    {
      number: 11,
      title: 'Flush',
      description: 'Press the flush button or lever firmly. Watch to ensure waste is flushed away completely. If it doesn\'t flush properly, wait and try again. Lower the seat/lid before flushing to minimize aerosols.',
      icon: <Wind className="size-8" />,
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      number: 12,
      title: 'Final Check',
      description: 'Ensure the toilet flushed completely and the area is clean. Use the toilet brush if needed. Put the seat down. Check that nothing is left behind.',
      icon: <Sparkles className="size-8" />,
      color: 'bg-amber-100 text-amber-600'
    },
    {
      number: 13,
      title: 'Wash Your Hands',
      description: 'Turn on the water, wet your hands, apply soap, and scrub all surfaces of your hands for at least 20 seconds. Rinse thoroughly and dry with a clean towel or air dryer.',
      icon: <Droplets className="size-8" />,
      color: 'bg-pink-100 text-pink-600'
    }
  ];

  const tips = [
    'Always check for toilet paper before sitting down',
    'Put the seat down when finished (and before flushing if possible)',
    'Don\'t flush items like wipes, feminine products, paper towels, or dental floss',
    'Keep the bathroom clean for the next person',
    'Use the toilet brush if needed - it\'s there for everyone\'s benefit',
    'If the toilet is clogged, notify someone or use the plunger if available',
    'Avoid touching your face before washing your hands',
    'Use a paper towel to open the door handle when leaving if available'
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-gray-900">
          Proper Toilet Usage Guide
        </h1>
        <p className="text-lg text-gray-600">
          A step-by-step diagram for using a toilet correctly
        </p>
      </div>

      {/* Main Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((step) => (
          <Card key={step.number} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className={`${step.color} rounded-full p-4 shrink-0`}>
                  {step.icon}
                </div>
                <div className="flex-1">
                  <div className="inline-block px-3 py-1 bg-gray-900 text-white rounded-full text-sm font-semibold mb-2">
                    Step {step.number}
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Visual Flow Diagram */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="size-6 text-green-600" />
            Quick Reference Flow
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`${step.color} rounded-full p-3`}>
                    {step.icon}
                  </div>
                  <span className="mt-2 text-sm font-medium text-gray-700">
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <ArrowDown className="size-6 text-gray-400 mx-2 rotate-[-90deg] hidden sm:block" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Important Tips */}
      <Card className="bg-amber-50 border-amber-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-900">
            <AlertCircle className="size-6" />
            Important Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="size-5 text-amber-600 shrink-0 mt-0.5" />
                <span className="text-amber-900">{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Hygiene Reminder */}
      <div className="bg-green-600 text-white rounded-xl p-8 text-center">
        <Droplets className="size-12 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">Remember: Hand Washing is Essential!</h3>
        <p className="text-green-100">
          Proper hand hygiene prevents the spread of germs and keeps everyone healthy.
        </p>
      </div>

      {/* Wiping Diagram */}
      <WipingDiagram />

      {/* Interactive Demo */}
      <InteractiveWipingDemo />

      {/* Upper Decker Demographics */}
      <UpperDeckerDemographics />

      {/* Becoming a Better Toilet User */}
      <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-900 text-2xl">
            <Sparkles className="size-8" />
            How to Become a Better Toilet User
          </CardTitle>
          <p className="text-purple-700 mt-2">
            Master these habits to be a considerate and hygienic bathroom user
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-100 text-blue-600 rounded-full p-3">
                  <CheckCircle2 className="size-6" />
                </div>
                <h4 className="font-semibold text-lg">Practice Courtesy</h4>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>• Always leave the bathroom cleaner than you found it</li>
                <li>• Replace the toilet paper roll if you use the last of it</li>
                <li>• Be quick but thorough - others may be waiting</li>
                <li>• Avoid loud noises or phone conversations in public restrooms</li>
                <li>• Respect privacy - don't peek under stalls or rush others</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-green-100 text-green-600 rounded-full p-3">
                  <Sparkles className="size-6" />
                </div>
                <h4 className="font-semibold text-lg">Maintain Cleanliness</h4>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>• Use the toilet brush when necessary without shame</li>
                <li>• Wipe up any water splashes on the seat or floor</li>
                <li>• Dispose of personal items properly (not in the toilet)</li>
                <li>• Use toilet seat covers or sanitize when needed</li>
                <li>• Check behind you before leaving the stall</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-purple-100 text-purple-600 rounded-full p-3">
                  <Droplets className="size-6" />
                </div>
                <h4 className="font-semibold text-lg">Improve Hygiene</h4>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>• Always wash hands - even if you think they're clean</li>
                <li>• Use proper hand washing technique every time</li>
                <li>• Consider using hand sanitizer as backup</li>
                <li>• Keep fingernails trimmed and clean</li>
                <li>• Avoid touching bathroom surfaces unnecessarily</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-amber-100 text-amber-600 rounded-full p-3">
                  <AlertCircle className="size-6" />
                </div>
                <h4 className="font-semibold text-lg">Be Prepared</h4>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>• Check for supplies before you commit</li>
                <li>• Carry pocket tissues or wipes for emergencies</li>
                <li>• Know where public restrooms are in your area</li>
                <li>• Don't wait until the last second - plan ahead</li>
                <li>• Keep hand sanitizer with you when traveling</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-rose-100 text-rose-600 rounded-full p-3">
                  <User className="size-6" />
                </div>
                <h4 className="font-semibold text-lg">Show Consideration</h4>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>• Put the seat down in shared/home bathrooms</li>
                <li>• Use air freshener or matches if available</li>
                <li>• Give the next person a moment before entering</li>
                <li>• Report maintenance issues to property managers</li>
                <li>• Be understanding - everyone uses the bathroom</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-teal-100 text-teal-600 rounded-full p-3">
                  <Wind className="size-6" />
                </div>
                <h4 className="font-semibold text-lg">Environmental Care</h4>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>• Use only the toilet paper you need</li>
                <li>• Don't let water run unnecessarily</li>
                <li>• Use the appropriate flush button (half/full flush)</li>
                <li>• Dispose of waste properly - never litter</li>
                <li>• Turn off lights when leaving public restrooms</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Master Toilet User Badge */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-white rounded-xl p-8 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full p-4 mb-4">
            <Sparkles className="size-16" />
          </div>
          <h3 className="text-3xl font-bold mb-3">Congratulations! 🎉</h3>
          <p className="text-lg mb-2">
            You're now on your way to becoming a Master Toilet User!
          </p>
          <p className="text-white/90">
            Remember: Great toilet etiquette is about respect, hygiene, and consideration for others.
            Practice these habits daily and you'll make the world a cleaner, more pleasant place for everyone.
          </p>
        </div>
      </div>

      {/* Troubleshooting Addendum */}
      <div className="border-t-4 border-dashed border-gray-300 pt-8">
        <Card className="bg-gray-50 border-2 border-gray-300">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-gray-900 text-2xl">
                  <AlertCircle className="size-8" />
                  Troubleshooting Guide: Uncommon Public Toilet Problems
                </CardTitle>
                <p className="text-gray-600 mt-2">
                  Solutions for unusual situations you might encounter
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Problem 1 */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-red-100 text-red-600 rounded p-2 shrink-0">
                    <AlertCircle className="size-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Automatic Flush Won't Activate</h5>
                    <p className="text-sm text-gray-500 mt-1">Sensor-based toilet not responding</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-sm text-gray-700">
                  <p className="font-semibold mb-2">Solutions:</p>
                  <ul className="space-y-1">
                    <li>→ Wave hand slowly in front of sensor</li>
                    <li>→ Look for manual flush button (often small, on side or top)</li>
                    <li>→ Stand up and step back to trigger sensor</li>
                    <li>→ Check for a small push button near sensor</li>
                  </ul>
                </div>
              </div>

              {/* Problem 2 */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-orange-100 text-orange-600 rounded p-2 shrink-0">
                    <AlertCircle className="size-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Door Lock is Broken/Missing</h5>
                    <p className="text-sm text-gray-500 mt-1">Cannot secure stall door</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-sm text-gray-700">
                  <p className="font-semibold mb-2">Solutions:</p>
                  <ul className="space-y-1">
                    <li>→ Try a different stall if available</li>
                    <li>→ Hold door closed with foot while using</li>
                    <li>→ Ask someone to stand guard outside</li>
                    <li>→ Knock repeatedly to signal occupancy</li>
                  </ul>
                </div>
                
                {/* Ideal Guard Description */}
                <div className="mt-3 bg-blue-50 border-l-4 border-blue-400 rounded p-3 text-sm">
                  <p className="font-semibold text-blue-900 mb-2">👤 Choosing the Right Person to Stand Guard:</p>
                  <ul className="space-y-1 text-blue-800">
                    <li>• <span className="font-semibold">Friend or family member</span> - Someone you know and trust</li>
                    <li>• <span className="font-semibold">Same gender</span> - Reduces awkwardness for both parties</li>
                    <li>• <span className="font-semibold">Appears responsible</span> - Professional demeanor, not distracted</li>
                    <li>• <span className="font-semibold">Staff member</span> - Janitors, store employees (ideal choice)</li>
                    <li>• <span className="font-semibold">Parent with child</span> - Often helpful and understanding</li>
                    <li>• <span className="font-semibold">Avoid</span> - Groups of teenagers, intoxicated individuals, or anyone making you uncomfortable</li>
                  </ul>
                  <p className="mt-2 text-xs text-blue-700 italic">
                    Polite approach: "Excuse me, the lock is broken. Would you mind standing here for just a moment to make sure no one opens the door?"
                  </p>
                </div>
              </div>

              {/* Problem 3 */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-yellow-100 text-yellow-600 rounded p-2 shrink-0">
                    <AlertCircle className="size-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Toilet Seat is Broken or Missing</h5>
                    <p className="text-sm text-gray-500 mt-1">Seat is cracked, loose, or absent</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-sm text-gray-700">
                  <p className="font-semibold mb-2">Solutions:</p>
                  <ul className="space-y-1">
                    <li>→ Use a different stall if possible</li>
                    <li>→ Hover/squat without sitting (use leg strength)</li>
                    <li>→ Layer toilet paper on rim if you must sit</li>
                    <li>→ Report to facility management</li>
                  </ul>
                </div>
              </div>

              {/* Problem 4 */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-blue-100 text-blue-600 rounded p-2 shrink-0">
                    <AlertCircle className="size-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Toilet Paper Dispenser Won't Open</h5>
                    <p className="text-sm text-gray-500 mt-1">Locked or jammed dispenser</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-sm text-gray-700">
                  <p className="font-semibold mb-2">Solutions:</p>
                  <ul className="space-y-1">
                    <li>→ Look for release button or lever on bottom/side</li>
                    <li>→ Pull gently - some have slow-release mechanisms</li>
                    <li>→ Check for backup roll on top of dispenser</li>
                    <li>→ Ask neighboring stalls for paper passed under</li>
                  </ul>
                </div>
              </div>

              {/* Problem 5 */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-purple-100 text-purple-600 rounded p-2 shrink-0">
                    <AlertCircle className="size-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Water Keeps Running Continuously</h5>
                    <p className="text-sm text-gray-500 mt-1">Won't stop after flushing</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-sm text-gray-700">
                  <p className="font-semibold mb-2">Solutions:</p>
                  <ul className="space-y-1">
                    <li>→ Try flushing again - may reset mechanism</li>
                    <li>→ Look for shut-off valve near base (turn clockwise)</li>
                    <li>→ Jiggle the handle gently</li>
                    <li>→ Notify facility staff immediately</li>
                  </ul>
                </div>
              </div>

              {/* Problem 6 */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-green-100 text-green-600 rounded p-2 shrink-0">
                    <AlertCircle className="size-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Automatic Soap Dispenser Not Working</h5>
                    <p className="text-sm text-gray-500 mt-1">Sensor not dispensing soap</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-sm text-gray-700">
                  <p className="font-semibold mb-2">Solutions:</p>
                  <ul className="space-y-1">
                    <li>→ Try different dispensers in the bathroom</li>
                    <li>→ Move hands closer/further from sensor</li>
                    <li>→ Look for manual pump dispensers nearby</li>
                    <li>→ Use water only, then sanitizer after leaving</li>
                  </ul>
                </div>
              </div>

              {/* Problem 7 */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-pink-100 text-pink-600 rounded p-2 shrink-0">
                    <AlertCircle className="size-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Toilet Has Unusual Flush System</h5>
                    <p className="text-sm text-gray-500 mt-1">Unfamiliar buttons or mechanisms</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-sm text-gray-700">
                  <p className="font-semibold mb-2">Solutions:</p>
                  <ul className="space-y-1">
                    <li>→ Dual buttons: Small = light flush, Large = full flush</li>
                    <li>→ Top button: Press down firmly and hold briefly</li>
                    <li>→ Side lever: Push down or pull up depending on design</li>
                    <li>→ Foot pedal: Step firmly on pedal at base</li>
                  </ul>
                </div>
              </div>

              {/* Problem 8 */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-teal-100 text-teal-600 rounded p-2 shrink-0">
                    <AlertCircle className="size-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Strange Sounds Coming from Toilet</h5>
                    <p className="text-sm text-gray-500 mt-1">Gurgling, hissing, or whistling noises</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-sm text-gray-700">
                  <p className="font-semibold mb-2">Solutions:</p>
                  <ul className="space-y-1">
                    <li>→ Usually plumbing issues - safe to use but report it</li>
                    <li>→ Gurgling may indicate venting problem</li>
                    <li>→ Hissing often means valve leak (not urgent)</li>
                    <li>→ If very loud or water spraying, use different stall</li>
                  </ul>
                </div>
              </div>

              {/* Problem 9 - Australia */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-indigo-100 text-indigo-600 rounded p-2 shrink-0">
                    <AlertCircle className="size-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">Water Running "Backwards" in Australia 🇦🇺</h5>
                    <p className="text-sm text-gray-500 mt-1">Concerned about Southern Hemisphere toilet behavior</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-sm text-gray-700">
                  <p className="font-semibold mb-2">Good News:</p>
                  <ul className="space-y-1">
                    <li>→ This is actually a myth! Toilets don't flush backwards in Australia</li>
                    <li>→ The Coriolis effect is too weak to affect toilet water</li>
                    <li>→ Flush direction is determined by toilet jet design, not hemisphere</li>
                    <li>→ Australian toilets work exactly the same as everywhere else</li>
                  </ul>
                </div>
                
                <div className="mt-3 bg-green-50 border-l-4 border-green-400 rounded p-3 text-sm">
                  <p className="font-semibold text-green-900 mb-2">🌏 Fun Fact:</p>
                  <p className="text-green-800">
                    If the water IS behaving strangely, it's likely a plumbing issue or an unusual toilet design - not because you're "down under"! 
                    Australian toilets are just as reliable as toilets anywhere else in the world. The only thing that's different is you might encounter a "dual flush" button more commonly.
                  </p>
                </div>
              </div>
            </div>

            {/* General Tips Box */}
            <div className="mt-6 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-lg p-6">
              <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                <CheckCircle2 className="size-6" />
                General Emergency Principles
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-semibold mb-1">🔍 Always Inspect First</p>
                  <p className="text-gray-300">Check functionality before committing to use</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">🚪 Have a Backup Plan</p>
                  <p className="text-gray-300">Know where alternative facilities are located</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">📢 Report Problems</p>
                  <p className="text-gray-300">Help the next person by notifying staff</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}