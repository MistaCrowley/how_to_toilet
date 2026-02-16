import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle, TrendingUp } from 'lucide-react';

export function UpperDeckerDemographics() {
  // Satirical demographic data
  const ageData = [
    { age: '13-17', likelihood: 45, color: '#ef4444' },
    { age: '18-22', likelihood: 72, color: '#f97316' },
    { age: '23-27', likelihood: 38, color: '#f59e0b' },
    { age: '28-35', likelihood: 15, color: '#84cc16' },
    { age: '36-45', likelihood: 5, color: '#22c55e' },
    { age: '46-60', likelihood: 2, color: '#06b6d4' },
    { age: '60+', likelihood: 1, color: '#3b82f6' },
  ];

  const occasionData = [
    { occasion: 'House Party', likelihood: 85, color: '#dc2626' },
    { occasion: 'Revenge', likelihood: 78, color: '#ea580c' },
    { occasion: 'Fraternity Hazing', likelihood: 92, color: '#c026d3' },
    { occasion: 'Ex\'s House', likelihood: 88, color: '#e11d48' },
    { occasion: 'Workplace', likelihood: 12, color: '#059669' },
    { occasion: 'Own Home', likelihood: 3, color: '#0891b2' },
  ];

  const personalityData = [
    { type: 'Prankster', likelihood: 95, color: '#7c3aed' },
    { type: 'Vengeful', likelihood: 82, color: '#db2777' },
    { type: 'Intoxicated', likelihood: 89, color: '#dc2626' },
    { type: 'Peer Pressured', likelihood: 67, color: '#f97316' },
    { type: 'Thoughtful', likelihood: 2, color: '#22c55e' },
    { type: 'Respectful', likelihood: 0.5, color: '#06b6d4' },
  ];

  const educationData = [
    { level: 'High School', likelihood: 48, color: '#f59e0b' },
    { level: 'College (Current)', likelihood: 88, color: '#dc2626' },
    { level: 'College (Grad)', likelihood: 18, color: '#84cc16' },
    { level: 'Graduate Degree', likelihood: 4, color: '#22c55e' },
    { level: 'PhD', likelihood: 1, color: '#3b82f6' },
  ];

  return (
    <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-red-900 text-2xl">
          <AlertTriangle className="size-8" />
          Upper Decker Demographics: A Satirical Analysis
        </CardTitle>
        <p className="text-red-700 mt-2">
          Statistical breakdown of individuals most likely to commit this heinous toilet crime (Data: Institute of Bathroom Pranks, 2024)
        </p>
      </CardHeader>
      <CardContent>
        <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="size-6 text-yellow-700 shrink-0 mt-1" />
            <div>
              <p className="font-bold text-yellow-900 mb-1">What is an "Upper Decker"?</p>
              <p className="text-sm text-yellow-800">
                An "upper decker" is a malicious prank where someone defecates in the toilet's tank (cistern) rather than the bowl. 
                This causes foul water to flow into the bowl with each flush, often going undetected initially. It is considered 
                one of the most disrespectful and destructive bathroom pranks, potentially causing property damage and health hazards.
              </p>
              <p className="text-sm text-yellow-900 font-semibold mt-2">
                ⚠️ This is vandalism and may result in legal consequences. DO NOT DO THIS.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Age Demographics */}
          <div className="bg-white rounded-lg p-6 border-2 border-red-200">
            <h3 className="font-bold text-xl mb-4 text-red-900 flex items-center gap-2">
              <TrendingUp className="size-6" />
              Likelihood by Age Group
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="age" />
                <YAxis label={{ value: 'Likelihood (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  formatter={(value) => `${value}%`}
                  contentStyle={{ backgroundColor: '#fff', border: '2px solid #fca5a5' }}
                />
                <Bar dataKey="likelihood" radius={[8, 8, 0, 0]}>
                  {ageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-sm text-gray-600 mt-3 text-center italic">
              Peak perpetrators: College-age individuals (18-22) with 72% likelihood
            </p>
          </div>

          {/* Occasion Demographics */}
          <div className="bg-white rounded-lg p-6 border-2 border-orange-200">
            <h3 className="font-bold text-xl mb-4 text-orange-900 flex items-center gap-2">
              <TrendingUp className="size-6" />
              Likelihood by Occasion/Context
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={occasionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" label={{ value: 'Likelihood (%)', position: 'insideBottom', offset: -5 }} />
                <YAxis dataKey="occasion" type="category" width={120} />
                <Tooltip 
                  formatter={(value) => `${value}%`}
                  contentStyle={{ backgroundColor: '#fff', border: '2px solid #fdba74' }}
                />
                <Bar dataKey="likelihood" radius={[0, 8, 8, 0]}>
                  {occasionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-sm text-gray-600 mt-3 text-center italic">
              Most common: Fraternity hazing (92%), followed by revenge scenarios (78-88%)
            </p>
          </div>

          {/* Personality Type */}
          <div className="bg-white rounded-lg p-6 border-2 border-purple-200">
            <h3 className="font-bold text-xl mb-4 text-purple-900 flex items-center gap-2">
              <TrendingUp className="size-6" />
              Likelihood by Personality Type
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={personalityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis label={{ value: 'Likelihood (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  formatter={(value) => `${value}%`}
                  contentStyle={{ backgroundColor: '#fff', border: '2px solid #d8b4fe' }}
                />
                <Bar dataKey="likelihood" radius={[8, 8, 0, 0]}>
                  {personalityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-sm text-gray-600 mt-3 text-center italic">
              Pranksters (95%) and intoxicated individuals (89%) are the highest risk groups
            </p>
          </div>

          {/* Education Level */}
          <div className="bg-white rounded-lg p-6 border-2 border-amber-200">
            <h3 className="font-bold text-xl mb-4 text-amber-900 flex items-center gap-2">
              <TrendingUp className="size-6" />
              Likelihood by Education Level
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={educationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="level" />
                <YAxis label={{ value: 'Likelihood (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  formatter={(value) => `${value}%`}
                  contentStyle={{ backgroundColor: '#fff', border: '2px solid #fcd34d' }}
                />
                <Bar dataKey="likelihood" radius={[8, 8, 0, 0]}>
                  {educationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-sm text-gray-600 mt-3 text-center italic">
              Current college students show the highest likelihood (88%), inversely correlated with education completion
            </p>
          </div>
        </div>

        {/* Key Findings */}
        <div className="mt-6 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg p-6">
          <h4 className="font-bold text-xl mb-4">🔍 Key Findings from This "Study"</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold mb-2">👤 Typical Profile:</p>
              <ul className="space-y-1 text-red-100">
                <li>• Male, ages 18-22</li>
                <li>• Current college student</li>
                <li>• At a party or social gathering</li>
                <li>• Under influence of alcohol</li>
                <li>• Egged on by peers</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2">📊 Risk Factors:</p>
              <ul className="space-y-1 text-red-100">
                <li>• Fraternity/sorority involvement</li>
                <li>• History of pranking behavior</li>
                <li>• Seeking revenge</li>
                <li>• Low impulse control</li>
                <li>• Limited regard for consequences</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2">🎯 High-Risk Locations:</p>
              <ul className="space-y-1 text-red-100">
                <li>• House parties</li>
                <li>• Ex-partner's residence</li>
                <li>• Fraternity/sorority houses</li>
                <li>• Friend's bathroom (after dispute)</li>
                <li>• Vacation rentals</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2">⚖️ Legal Consequences:</p>
              <ul className="space-y-1 text-red-100">
                <li>• Criminal mischief/vandalism charges</li>
                <li>• Property damage liability</li>
                <li>• Potential civil lawsuit</li>
                <li>• Cleanup costs ($500-2000+)</li>
                <li>• Possible jail time</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Prevention & Response */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-green-50 border-2 border-green-400 rounded-lg p-5">
            <h5 className="font-bold text-green-900 mb-3 flex items-center gap-2">
              🛡️ How to Prevent Being a Victim
            </h5>
            <ul className="text-sm text-green-800 space-y-2">
              <li>• Lock bathrooms during house parties</li>
              <li>• Monitor guests with known prankster tendencies</li>
              <li>• Install toilet tank locks in high-risk scenarios</li>
              <li>• Check tanks after suspicious guests leave</li>
              <li>• Limit bathroom access to trusted individuals only</li>
              <li>• Consider security cameras in hallways (not bathrooms)</li>
            </ul>
          </div>

          <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-5">
            <h5 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
              🔧 What to Do If You're a Victim
            </h5>
            <ul className="text-sm text-blue-800 space-y-2">
              <li>• <strong>Immediately stop using the toilet</strong></li>
              <li>• Wear gloves and open the tank lid</li>
              <li>• Remove the waste (use bags/gloves)</li>
              <li>• Flush multiple times to clear the tank</li>
              <li>• Clean tank with disinfectant thoroughly</li>
              <li>• Document for potential legal action</li>
              <li>• Consider filing police report if severe</li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 bg-gray-900 text-white rounded-lg p-5">
          <p className="text-sm mb-2">
            <span className="font-bold text-red-400">⚠️ DISCLAIMER:</span> This data is satirical and for entertainment purposes only. 
            The "Institute of Bathroom Pranks" is fictional. These statistics are based on internet lore, anecdotal evidence, and common sense rather than rigorous academic research.
          </p>
          <p className="text-sm text-gray-300">
            <span className="font-bold">Serious Note:</span> Upper decking is property destruction, is never funny to the victim, can cause thousands of dollars in damage, 
            spreads disease, and may result in criminal charges. If you're considering doing this: <span className="font-bold text-red-400">DON'T</span>. 
            Be a respectful human being and use toilets properly.
          </p>
        </div>

        {/* Hypothetical Dialog Scenario */}
        <div className="mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-lg p-6">
          <h4 className="font-bold text-xl mb-3 text-blue-900 flex items-center gap-2">
            <AlertTriangle className="size-7 text-blue-700" />
            Hypothetical Scenario: When Statistics Lie
          </h4>
          <p className="text-sm text-blue-800 mb-4">
            According to our data, a man over 60 with a doctorate has a 0.01% chance of committing this act. 
            Here's what that incredibly rare interaction might look like:
          </p>

          <div className="bg-white rounded-lg border-2 border-blue-200 p-5">
            <div className="mb-4 bg-blue-100 border-l-4 border-blue-600 p-3">
              <p className="text-sm font-semibold text-blue-900">
                📍 LOCATION: Public park restroom, 2:47 PM on a Tuesday
              </p>
              <p className="text-xs text-blue-700 mt-1">
                Officer Patricia Morrison responds to a suspicious activity report
              </p>
            </div>

            <div className="space-y-4">
              {/* Dialog exchanges */}
              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Knocking on stall door]</span> "Sir, this is Officer Morrison with the Parks Police. I need you to come out of there immediately."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Flustered, from inside]</span> "Oh! Yes, just a moment, officer. I'm... uh... I'll be right out."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Now, please. And keep your hands where I can see them."
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-300 pt-3 text-center text-xs text-gray-500">
                [ Dr. Henderson, 67, emerges looking disheveled. He's wearing a cardigan and has reading glasses hanging from a chain ]
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Officer, I can explain—"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Looking at the open toilet tank lid]</span> "Sir... what exactly were you doing with the toilet tank?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Adjusting his glasses nervously]</span> "Well, you see, officer, I was checking the flapper valve mechanism. Purely academic interest. I'm actually a professor emeritus of Mechanical Engineering—"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Skeptical, arms crossed]</span> "Uh-huh. And you needed to stand on the toilet seat to inspect the 'flapper valve mechanism'?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "I... well... you see, the angle of observation is crucial for proper assessment of the fill valve and overflow tube alignment—"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Dr. Henderson, I received a call about suspicious activity. A witness said someone was 'squatting over the toilet tank in a very unusual manner.' Would you like to revise your story?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Long pause, then sighs heavily]</span> "Officer, I... this is extremely embarrassing. I was attempting what the kids call an 'upper decker.'"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Blinking in disbelief]</span> "I'm sorry... 'the kids'? Sir, how old are you?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Sixty-seven. But age is just a number, officer."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Rubbing her temples]</span> "And you have a doctorate in...?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Mechanical Engineering from MIT, actually. Also a master's in Ethics, ironically enough."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Oh, that IS ironic. Dr. Henderson, why on earth would you do this?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Looking down shamefully]</span> "My grandson... he bet me I wouldn't do it. Said I was too old and 'proper' to ever do anything wild. He bet me $50. I just wanted to prove I could still be... spontaneous."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Pinching bridge of nose]</span> "So let me get this straight. A 67-year-old retired professor with a PhD from MIT and a master's in Ethics decided to commit vandalism in a public park bathroom... over a $50 bet with his grandson?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Quietly]</span> "When you put it like that, it sounds quite foolish."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "That's because it IS foolish, doctor. This is criminal mischief. Vandalism. Destruction of public property. Do you understand the seriousness of this?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Yes, officer. I... I don't know what came over me. This is completely out of character. I've never even gotten a parking ticket."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Taking out citation book]</span> "Well, you're about to get more than a parking ticket. I'm citing you for vandalism and destruction of public property. That's a $500 fine and possible community service."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Wincing]</span> "Five hundred dollars? That's... that's ten times what my grandson bet me."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Plus the city will likely bill you for professional cleaning and sanitization of the toilet tank. That could be another $200-300. And this will be on your record."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Turning pale]</span> "My wife is going to kill me. And my colleagues at the university... I'm on the ethics advisory board!"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Maybe you should have thought of that before trying to impress your grandson with a bathroom prank. Here's your citation. You need to appear in court on this date, or pay the fine online within 30 days."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Taking the citation with shaking hands]</span> "Officer, is there any way we could... I mean, could I perhaps just clean it up myself and we forget this happened?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "No, sir. The citation has been issued. This is a health code violation and vandalism. However, I will note in my report that you were cooperative and showed genuine remorse. That might help when you see the judge."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Thank you, officer. I... I am truly sorry. This was monumentally stupid."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Yes, it was. Dr. Henderson, you're 67 years old. You have a doctorate from MIT. You should know better. Don't let your grandson goad you into doing something this ridiculous again."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Nodding miserably]</span> "I won't, officer. I promise you that. Can I... can I go now?"
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    "Yes, you're free to leave. But Dr. Henderson? Maybe spend that $50 on a book about making better life choices."
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-gray-600 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  DR. HENDERSON
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Walking away dejectedly]</span> "I think I already have several of those. I apparently didn't read them carefully enough."
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-300 pt-3 text-center text-xs text-gray-500">
                [ Officer Morrison watches Dr. Henderson shuffle away, shaking her head in disbelief ]
              </div>

              <div className="flex gap-3">
                <div className="bg-blue-700 text-white rounded-lg px-3 py-1 text-xs font-bold h-fit">
                  OFFICER
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="italic">[Speaking into radio]</span> "Dispatch, this is Morrison. Vandalism situation resolved. And for the record? I've officially seen everything now."
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-red-100 to-orange-100 border-2 border-red-300 rounded p-4">
              <p className="font-bold text-red-900 mb-2 flex items-center gap-2">
                <AlertTriangle className="size-5" />
                Key Takeaways from This Scenario:
              </p>
              <ul className="text-sm text-red-800 space-y-2">
                <li>• <strong>Age and education don't excuse bad behavior</strong> - Even highly educated professionals can make terrible decisions</li>
                <li>• <strong>Peer pressure affects all ages</strong> - Don't let anyone, including family, pressure you into illegal acts</li>
                <li>• <strong>$50 bet cost $700+</strong> - The fine ($500) + cleaning ($200-300) was 14x the wager</li>
                <li>• <strong>Permanent record</strong> - Dr. Henderson now has a criminal citation that could affect his reputation</li>
                <li>• <strong>Personal consequences</strong> - Beyond legal penalties, there's embarrassment, relationship damage, and social impact</li>
                <li>• <strong>It's never worth it</strong> - The momentary "thrill" is vastly outweighed by consequences</li>
              </ul>
            </div>

            <div className="mt-4 bg-blue-100 border-l-4 border-blue-600 rounded p-4">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">Note to Readers:</span> This scenario, while fictional, accurately represents the legal consequences 
                of upper decking. Criminal mischief and vandalism charges are real, and fines typically range from $250-$1000+ depending on jurisdiction. 
                Additional costs for professional cleaning, plumbing repair, and potential civil lawsuits can add thousands more. Being caught by law enforcement 
                for this "prank" will result in a criminal record, fines, possible community service, and lasting embarrassment. 
                <span className="font-bold"> Don't be like Dr. Henderson. Use toilets properly and respect public property.</span>
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}