import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  Zap,
  Brain,
  Glasses,
  Leaf,
  Play,
  Trophy,
  BookOpen,
  Award,
  Flame,
  Calendar,
  Target,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">
                The Problem We're Solving
              </h3>
              <p className="text-sm text-red-800">
                PLC hardware is expensive, labs are limited, traditional
                simulators are static, and students lack hands-on learning
                opportunities. This creates barriers to quality industrial
                automation education.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm opacity-90 mb-1">AI Adaptive</div>
                  <div className="text-2xl font-bold">Learning</div>
                </div>
                <Brain className="w-12 h-12 opacity-80" />
              </div>
              <p className="text-sm opacity-90">
                Personalized curriculum that adapts to your learning pace and
                style
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm opacity-90 mb-1">AR/VR</div>
                  <div className="text-2xl font-bold">Digital Twin</div>
                </div>
                <Glasses className="w-12 h-12 opacity-80" />
              </div>
              <p className="text-sm opacity-90">
                Immersive 3D visualization of PLC systems without hardware
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm opacity-90 mb-1">Sustainability</div>
                  <div className="text-2xl font-bold">Engine</div>
                </div>
                <Leaf className="w-12 h-12 opacity-80" />
              </div>
              <p className="text-sm opacity-90">
                Track energy savings, cost reduction, and environmental impact
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm opacity-90 mb-1">Hardware-Free</div>
                  <div className="text-2xl font-bold">Access</div>
                </div>
                <Zap className="w-12 h-12 opacity-80" />
              </div>
              <p className="text-sm opacity-90">
                Learn anywhere, anytime without expensive equipment
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-lg border-2 border-blue-200 bg-gradient-to-br from-white to-blue-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    AK
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-800">
                      Welcome back, Alex!
                    </h2>
                    <div className="flex items-center gap-4 mt-2">
                      <Badge className="bg-yellow-500 text-white hover:bg-yellow-600">
                        Level 7
                      </Badge>
                      <span className="text-sm text-gray-600">
                        2,450 XP / 3,000 XP
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                      <Target className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Award className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Your Learning Journey</span>
                    <span className="text-gray-800 font-semibold">82%</span>
                  </div>
                  <Progress value={82} className="h-3" />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Beginner</span>
                    <span>Intermediate</span>
                    <span>Advanced</span>
                  </div>
                </div>

                <Link to="/ladder-builder">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 text-lg font-semibold shadow-lg">
                    <Play className="w-5 h-5 mr-2" />
                    Continue Learning
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Link to="/practice">
                <Card className="hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-white to-purple-50 border-purple-200">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                      <Target className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">
                      Practice Problems
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      45 problems available
                    </p>
                    <Badge className="bg-purple-500">23 solved</Badge>
                  </CardContent>
                </Card>
              </Link>

              <Card className="hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-white to-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Lessons</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    12 modules to explore
                  </p>
                  <Badge className="bg-blue-500">7 completed</Badge>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-white to-orange-50 border-orange-200">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Challenges</h3>
                  <p className="text-sm text-gray-600 mb-3">Live contests</p>
                  <Badge className="bg-orange-500">2 active</Badge>
                </CardContent>
              </Card>

              <Link to="/profile">
                <Card className="hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-white to-green-50 border-green-200">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                      <Award className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Certificates</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Earn credentials
                    </p>
                    <Badge className="bg-green-500">3 earned</Badge>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="shadow-lg bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-orange-600" />
                  Daily Streak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-5xl font-bold text-orange-600 mb-2">
                    12
                  </div>
                  <p className="text-sm text-gray-600 mb-4">days in a row!</p>
                  <div className="flex justify-center gap-2">
                    {[...Array(7)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          i < 5
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}
                      >
                        <Flame className="w-4 h-4" />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Upcoming Contests
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="font-semibold text-sm mb-1">
                    PLC Sprint Challenge
                  </div>
                  <div className="text-xs text-gray-600">
                    Starts in 2 days • 150 XP
                  </div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="font-semibold text-sm mb-1">
                    Advanced Sequencing
                  </div>
                  <div className="text-xs text-gray-600">
                    Starts in 5 days • 300 XP
                  </div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="font-semibold text-sm mb-1">
                    Industry Automation
                  </div>
                  <div className="text-xs text-gray-600">
                    Starts in 1 week • 500 XP
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      Completed "Timer Basics"
                    </div>
                    <div className="text-xs text-gray-500">2 hours ago</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <Award className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Earned new badge</div>
                    <div className="text-xs text-gray-500">Yesterday</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                    <Target className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      Solved 5 problems
                    </div>
                    <div className="text-xs text-gray-500">2 days ago</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
