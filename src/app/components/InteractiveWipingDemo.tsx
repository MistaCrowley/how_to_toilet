import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowDown, CheckCircle2, RotateCcw, Play } from 'lucide-react';

export function InteractiveWipingDemo() {
  const [step, setStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const steps = [
    {
      title: "Starting Position",
      description: "You are seated on the toilet. Remain seated throughout the process.",
      instruction: "Click 'Next Step' to begin the wiping process"
    },
    {
      title: "Reach for Tissue",
      description: "Grab toilet paper and fold it into 3-4 layers for adequate thickness.",
      instruction: "Prepare your tissue before reaching"
    },
    {
      title: "Position Hand",
      description: "Reach behind your back or between your legs (whichever is comfortable).",
      instruction: "Get into proper position"
    },
    {
      title: "Wipe Front to Back",
      description: "This is the critical step! Always wipe from front (genital area) toward back (spine).",
      instruction: "Watch the animation showing the correct direction"
    },
    {
      title: "Use Gentle Pressure",
      description: "Pat and wipe with gentle but firm pressure. Don't scrub aggressively.",
      instruction: "Be thorough but gentle"
    },
    {
      title: "Check & Repeat",
      description: "Check the tissue. If not clean, use fresh tissue and repeat steps 3-5.",
      instruction: "Continue until tissue is clean (typically 3-5 wipes)"
    },
    {
      title: "Complete!",
      description: "You've completed the proper wiping technique. Remember: always front to back!",
      instruction: "Great job! Click 'Start Over' to review"
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setIsAnimating(true);
      if (!completedSteps.includes(step)) {
        setCompletedSteps([...completedSteps, step]);
      }
      setTimeout(() => {
        setStep(step + 1);
        setIsAnimating(false);
      }, 500);
    }
  };

  const handlePrevious = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleReset = () => {
    setStep(0);
    setCompletedSteps([]);
    setIsAnimating(false);
  };

  const handlePlayAnimation = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 2000);
  };

  return (
    <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-purple-900 text-2xl">
          <Play className="size-8" />
          Interactive Demo: Proper Wiping Technique
        </CardTitle>
        <p className="text-purple-700 mt-2">
          Click through each step to learn the proper technique with visual guidance
        </p>
      </CardHeader>
      <CardContent>
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-purple-900">
              Step {step + 1} of {steps.length}
            </span>
            <span className="text-sm text-purple-700">
              {Math.round(((step + 1) / steps.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-purple-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Visual Demo Area */}
          <div className="bg-white rounded-lg p-6 border-2 border-purple-200 min-h-[400px] flex flex-col">
            <h3 className="font-bold text-lg mb-4 text-purple-900">Visual Demonstration</h3>
            
            <div className="flex-1 flex items-center justify-center relative bg-gradient-to-b from-blue-50 to-blue-100 rounded-lg p-8">
              {/* Seated Person Representation (simplified) */}
              <div className="relative">
                {/* Front Indicator */}
                <div 
                  className={`absolute -top-16 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${
                    step >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                  }`}
                >
                  <div className="bg-green-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg">
                    FRONT (Start Here)
                  </div>
                  <div className="w-1 h-8 bg-green-500 mx-auto" />
                </div>

                {/* Center Circle (representing seated position) */}
                <div className="relative w-48 h-48 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-xl">
                  <div className="text-white font-bold text-center">
                    <div className="text-4xl mb-2">🪑</div>
                    <div className="text-sm">Seated Position</div>
                  </div>

                  {/* Tissue/Hand Indicator */}
                  {step >= 1 && (
                    <div 
                      className={`absolute transition-all duration-1000 ${
                        step === 1 ? 'right-[-60px] top-1/2 transform -translate-y-1/2' :
                        step === 2 ? 'right-[-40px] bottom-[20px]' :
                        step === 3 ? (isAnimating ? 'top-[20px] right-[-40px]' : 'bottom-[20px] right-[-40px]') :
                        step >= 4 ? 'bottom-[60px] right-[-60px]' :
                        'right-[-60px] top-1/2'
                      }`}
                    >
                      <div className="bg-white border-4 border-purple-500 rounded-lg px-3 py-2 shadow-lg animate-pulse">
                        <div className="text-2xl">🧻</div>
                      </div>
                    </div>
                  )}

                  {/* Arrow Animation (Front to Back) */}
                  {step === 3 && (
                    <div className="absolute top-[-40px] left-1/2 transform -translate-x-1/2">
                      <div className={`transition-all duration-2000 ${isAnimating ? 'translate-y-[240px]' : 'translate-y-0'}`}>
                        <ArrowDown className="size-12 text-green-600 animate-bounce" strokeWidth={4} />
                        <ArrowDown className="size-12 text-green-600 -mt-6" strokeWidth={4} />
                        <ArrowDown className="size-12 text-green-600 -mt-6" strokeWidth={4} />
                      </div>
                    </div>
                  )}

                  {/* Wiping Motion Animation */}
                  {step === 4 && isAnimating && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl animate-pulse">✨</div>
                    </div>
                  )}

                  {/* Success Checkmark */}
                  {step === 6 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <CheckCircle2 className="size-24 text-green-500 animate-bounce" strokeWidth={3} />
                    </div>
                  )}
                </div>

                {/* Back Indicator */}
                <div 
                  className={`absolute -bottom-16 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${
                    step >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                  }`}
                >
                  <div className="w-1 h-8 bg-red-500 mx-auto" />
                  <div className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg">
                    BACK (End Here)
                  </div>
                </div>
              </div>
            </div>

            {/* Play Animation Button for Step 3 */}
            {step === 3 && (
              <Button
                onClick={handlePlayAnimation}
                className="mt-4 w-full bg-green-600 hover:bg-green-700"
                disabled={isAnimating}
              >
                <Play className="size-4 mr-2" />
                {isAnimating ? 'Animating...' : 'Play Front-to-Back Animation'}
              </Button>
            )}

            {/* Play Animation Button for Step 4 */}
            {step === 4 && (
              <Button
                onClick={handlePlayAnimation}
                className="mt-4 w-full bg-purple-600 hover:bg-purple-700"
                disabled={isAnimating}
              >
                <Play className="size-4 mr-2" />
                {isAnimating ? 'Wiping...' : 'Demonstrate Gentle Wiping Motion'}
              </Button>
            )}
          </div>

          {/* Instructions Area */}
          <div className="bg-white rounded-lg p-6 border-2 border-purple-200">
            <div className="mb-4">
              <h3 className="font-bold text-2xl text-purple-900 mb-2">
                {steps[step].title}
              </h3>
              <div className="h-1 w-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded" />
            </div>

            <div className="space-y-4">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <p className="text-gray-800 font-semibold mb-2">What's Happening:</p>
                <p className="text-gray-700">{steps[step].description}</p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-gray-800 font-semibold mb-2">Remember:</p>
                <p className="text-gray-700">{steps[step].instruction}</p>
              </div>

              {/* Special warnings/tips for specific steps */}
              {step === 3 && (
                <div className="bg-green-50 border-2 border-green-400 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="size-5 text-green-700" />
                    <p className="text-green-900 font-bold">CRITICAL STEP!</p>
                  </div>
                  <p className="text-green-800 text-sm">
                    Front to back prevents bacteria from spreading to the urinary tract. 
                    This is especially important for women but good practice for everyone.
                  </p>
                </div>
              )}

              {step === 5 && (
                <div className="bg-amber-50 border border-amber-300 rounded-lg p-4">
                  <p className="text-amber-900 font-semibold mb-2">💡 Pro Tip:</p>
                  <p className="text-amber-800 text-sm">
                    Most people need 3-5 wipes to be completely clean. Don't rush - proper hygiene 
                    takes a moment but prevents discomfort and health issues.
                  </p>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-6 flex gap-3">
              {step > 0 && step < steps.length - 1 && (
                <Button
                  onClick={handlePrevious}
                  variant="outline"
                  className="flex-1 border-purple-300 text-purple-700 hover:bg-purple-50"
                >
                  Previous
                </Button>
              )}
              
              {step < steps.length - 1 && (
                <Button
                  onClick={handleNext}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  Next Step →
                </Button>
              )}

              {step === steps.length - 1 && (
                <Button
                  onClick={handleReset}
                  className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
                >
                  <RotateCcw className="size-4 mr-2" />
                  Start Over
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Steps Overview */}
        <div className="mt-6 bg-white rounded-lg p-4 border border-purple-200">
          <h4 className="font-bold text-purple-900 mb-3">Your Progress:</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
            {steps.map((s, index) => (
              <div
                key={index}
                className={`p-2 rounded text-center text-xs font-semibold transition-all ${
                  index === step
                    ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white scale-105 shadow-lg'
                    : index < step
                    ? 'bg-green-100 text-green-800 border border-green-300'
                    : 'bg-gray-100 text-gray-500 border border-gray-200'
                }`}
              >
                {index < step && <CheckCircle2 className="size-4 mx-auto mb-1" />}
                <div>{index + 1}. {s.title.split(' ')[0]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Reference */}
        <div className="mt-6 bg-gradient-to-r from-purple-700 to-pink-700 text-white rounded-lg p-5">
          <h4 className="font-bold mb-2 text-lg">🎯 Quick Reference:</h4>
          <ul className="text-sm space-y-1 text-purple-100">
            <li>✓ Stay seated while wiping</li>
            <li>✓ Use 3-4 layers of folded tissue</li>
            <li>✓ Always wipe FRONT to BACK (never reverse!)</li>
            <li>✓ Use gentle, firm pressure</li>
            <li>✓ Repeat with fresh tissue until clean</li>
            <li>✓ Typically requires 3-5 wipes</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
