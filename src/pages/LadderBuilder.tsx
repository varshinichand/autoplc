import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Plus,
  Trash2,
  Undo,
  Redo,
  RotateCw,
  ZoomIn,
  Minimize,
  Lightbulb,
  AlertTriangle,
  Users,
  MessageSquare,
  ThumbsUp,
  Glasses,
} from 'lucide-react';

type RungElement = {
  type: 'NO' | 'NC' | 'COIL' | 'TIMER' | 'COUNTER' | 'EMPTY';
  label?: string;
};

type Rung = {
  id: number;
  elements: RungElement[];
  active: boolean;
};

export default function LadderBuilder() {
  const [rungs, setRungs] = useState<Rung[]>([
    {
      id: 1,
      elements: [
        { type: 'NO', label: 'X0' },
        { type: 'NO', label: 'X1' },
        { type: 'COIL', label: 'Y0' },
      ],
      active: true,
    },
    {
      id: 2,
      elements: [
        { type: 'NC', label: 'X2' },
        { type: 'TIMER', label: 'T0' },
        { type: 'COIL', label: 'Y1' },
      ],
      active: false,
    },
    {
      id: 3,
      elements: [{ type: 'EMPTY' }, { type: 'EMPTY' }, { type: 'EMPTY' }],
      active: false,
    },
  ]);

  const [isRunning, setIsRunning] = useState(false);

  const addRung = () => {
    const newRung: Rung = {
      id: rungs.length + 1,
      elements: [{ type: 'EMPTY' }, { type: 'EMPTY' }, { type: 'EMPTY' }],
      active: false,
    };
    setRungs([...rungs, newRung]);
  };

  const getElementStyle = (type: string) => {
    switch (type) {
      case 'NO':
        return 'bg-blue-100 border-blue-400 text-blue-700';
      case 'NC':
        return 'bg-purple-100 border-purple-400 text-purple-700';
      case 'COIL':
        return 'bg-green-100 border-green-400 text-green-700';
      case 'TIMER':
        return 'bg-orange-100 border-orange-400 text-orange-700';
      case 'COUNTER':
        return 'bg-red-100 border-red-400 text-red-700';
      default:
        return 'bg-gray-50 border-gray-300 text-gray-400 border-dashed';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-[1800px] mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            AI Ladder Logic Builder
          </h1>
          <p className="text-gray-600">
            Build and simulate PLC ladder logic with real-time digital twin
            visualization
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <Card className="shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-lg">Ladder Logic Editor</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Undo className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Redo className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {rungs.map((rung) => (
                  <div
                    key={rung.id}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      rung.active
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-gray-600">
                        Rung {rung.id}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0"
                      >
                        <Trash2 className="w-3 h-3 text-gray-400" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-0.5 bg-gray-400"></div>
                      {rung.elements.map((element, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div
                            className={`px-3 py-2 rounded border-2 text-xs font-semibold min-w-[60px] text-center cursor-pointer hover:shadow-md transition-all ${getElementStyle(
                              element.type
                            )}`}
                          >
                            {element.type === 'EMPTY' ? '+' : element.label}
                          </div>
                          {idx < rung.elements.length - 1 && (
                            <div className="w-3 h-0.5 bg-gray-400"></div>
                          )}
                        </div>
                      ))}
                      <div className="w-4 h-0.5 bg-gray-400"></div>
                    </div>
                  </div>
                ))}
                <Button
                  variant="outline"
                  className="w-full border-dashed"
                  onClick={addRung}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Rung
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                  AI Help Panel
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-white rounded-lg p-3 border border-yellow-200">
                  <div className="flex items-start gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-red-800">
                        Error Detected
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        Rung 2: Timer output requires input condition
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-semibold text-sm text-blue-800 mb-1">
                    Explanation
                  </div>
                  <p className="text-xs text-gray-600">
                    A timer must have at least one input contact before it can
                    activate. Consider adding a normally-open (NO) or
                    normally-closed (NC) contact.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-3 border border-green-200">
                  <div className="font-semibold text-sm text-green-800 mb-1">
                    Hint
                  </div>
                  <p className="text-xs text-gray-600">
                    Try: X2 → Timer T0 → Coil Y1
                  </p>
                </div>

                <Button className="w-full bg-yellow-500 hover:bg-yellow-600">
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Get AI Suggestion
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <Card className="shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">
                  3D Digital Twin Simulation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                  <div className="relative z-10 text-center">
                    <div className="w-32 h-32 mx-auto mb-4 relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg transform rotate-12 opacity-50 animate-pulse"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                        <Glasses className="w-16 h-16 text-white" />
                      </div>
                    </div>
                    <div className="text-white text-lg font-semibold mb-2">
                      AR/VR Digital Twin
                    </div>
                    <div className="text-gray-400 text-sm mb-4">
                      3D visualization ready
                    </div>
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Badge className="bg-green-500 animate-pulse">
                        Connected
                      </Badge>
                      <Badge className="bg-blue-500">60 FPS</Badge>
                    </div>
                    <div className="flex justify-center gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-white/10 hover:bg-white/20 text-white border-white/20"
                      >
                        <RotateCw className="w-4 h-4 mr-1" />
                        Rotate
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-white/10 hover:bg-white/20 text-white border-white/20"
                      >
                        <ZoomIn className="w-4 h-4 mr-1" />
                        Zoom
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-white/10 hover:bg-white/20 text-white border-white/20"
                      >
                        <Minimize className="w-4 h-4 mr-1" />
                        Reset
                      </Button>
                    </div>
                  </div>

                  <div className="absolute top-4 left-4 space-y-2">
                    <div className="bg-white/10 backdrop-blur-sm rounded px-3 py-1 text-white text-xs">
                      X0: <span className="text-green-400">ON</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded px-3 py-1 text-white text-xs">
                      X1: <span className="text-green-400">ON</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded px-3 py-1 text-white text-xs">
                      Y0: <span className="text-green-400">ON</span>
                    </div>
                  </div>

                  <div className="absolute bottom-4 right-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded px-3 py-2 text-white text-xs">
                      <div className="font-semibold mb-1">Cycle Time</div>
                      <div className="text-2xl font-bold">12ms</div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2">
                  <Button
                    size="lg"
                    onClick={() => setIsRunning(!isRunning)}
                    className={`${
                      isRunning
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-green-600 hover:bg-green-700'
                    }`}
                  >
                    {isRunning ? (
                      <>
                        <Pause className="w-5 h-5 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 mr-2" />
                        Run
                      </>
                    )}
                  </Button>
                  <Button size="lg" variant="outline">
                    <SkipForward className="w-5 h-5 mr-2" />
                    Step
                  </Button>
                  <Button size="lg" variant="outline">
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Component Library</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-3 bg-blue-50 border-2 border-blue-200 rounded-lg text-center cursor-pointer hover:bg-blue-100 transition-all">
                    <div className="font-semibold text-sm text-blue-700">
                      NO
                    </div>
                    <div className="text-xs text-gray-600">
                      Normally Open
                    </div>
                  </div>
                  <div className="p-3 bg-purple-50 border-2 border-purple-200 rounded-lg text-center cursor-pointer hover:bg-purple-100 transition-all">
                    <div className="font-semibold text-sm text-purple-700">
                      NC
                    </div>
                    <div className="text-xs text-gray-600">
                      Normally Closed
                    </div>
                  </div>
                  <div className="p-3 bg-green-50 border-2 border-green-200 rounded-lg text-center cursor-pointer hover:bg-green-100 transition-all">
                    <div className="font-semibold text-sm text-green-700">
                      COIL
                    </div>
                    <div className="text-xs text-gray-600">Output</div>
                  </div>
                  <div className="p-3 bg-orange-50 border-2 border-orange-200 rounded-lg text-center cursor-pointer hover:bg-orange-100 transition-all">
                    <div className="font-semibold text-sm text-orange-700">
                      TIMER
                    </div>
                    <div className="text-xs text-gray-600">Time Delay</div>
                  </div>
                  <div className="p-3 bg-red-50 border-2 border-red-200 rounded-lg text-center cursor-pointer hover:bg-red-100 transition-all">
                    <div className="font-semibold text-sm text-red-700">
                      COUNTER
                    </div>
                    <div className="text-xs text-gray-600">Count Events</div>
                  </div>
                  <div className="p-3 bg-cyan-50 border-2 border-cyan-200 rounded-lg text-center cursor-pointer hover:bg-cyan-100 transition-all">
                    <div className="font-semibold text-sm text-cyan-700">
                      COMPARE
                    </div>
                    <div className="text-xs text-gray-600">Logic Gate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Card className="shadow-lg bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  Faculty Collaboration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-white rounded-lg p-3 border border-indigo-200">
                  <div className="flex items-start gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-semibold">
                      DR
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">
                        Dr. Ramirez
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        Suggested: Add interlock logic for safety
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <ThumbsUp className="w-3 h-3 mr-1" />
                      Apply
                    </Button>
                    <Button size="sm" variant="ghost" className="flex-1">
                      Dismiss
                    </Button>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-green-200">
                  <div className="flex items-start gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-semibold">
                      AI
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">AI Coach</div>
                      <p className="text-xs text-gray-600 mt-1">
                        Great progress! Consider optimizing timer delays.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3 border border-purple-200">
                  <div className="flex items-start gap-2">
                    <MessageSquare className="w-4 h-4 text-purple-600 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-semibold text-sm">
                        Peer Challenge
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        Sarah created a similar problem. View her solution?
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full mt-2"
                  >
                    View Solution
                  </Button>
                </div>

                <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-3 border border-indigo-300">
                  <div className="font-semibold text-sm text-indigo-900 mb-2">
                    Co-Created Challenges
                  </div>
                  <div className="space-y-2">
                    <div className="bg-white rounded px-2 py-1.5 text-xs">
                      Traffic Light Controller
                    </div>
                    <div className="bg-white rounded px-2 py-1.5 text-xs">
                      Conveyor Belt System
                    </div>
                  </div>
                  <Button
                    size="sm"
                    className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700"
                  >
                    Create New Challenge
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
