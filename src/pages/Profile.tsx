import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Award,
  Trophy,
  Target,
  Flame,
  Zap,
  BookOpen,
  Download,
  Leaf,
  DollarSign,
  Droplet,
  TrendingDown,
  Shield,
  Star,
  Crown,
  Lock,
} from 'lucide-react';

export default function Profile() {
  const badges = [
    {
      name: 'First Steps',
      description: 'Completed first problem',
      earned: true,
      icon: Target,
      color: 'from-green-400 to-emerald-600',
    },
    {
      name: 'Week Warrior',
      description: '7-day streak achieved',
      earned: true,
      icon: Flame,
      color: 'from-orange-400 to-red-600',
    },
    {
      name: 'Problem Solver',
      description: 'Solved 25 problems',
      earned: true,
      icon: Trophy,
      color: 'from-yellow-400 to-orange-600',
    },
    {
      name: 'Speed Demon',
      description: 'Solved problem in under 5 min',
      earned: true,
      icon: Zap,
      color: 'from-cyan-400 to-blue-600',
    },
    {
      name: 'Perfect Score',
      description: '100% on Advanced problem',
      earned: true,
      icon: Star,
      color: 'from-purple-400 to-pink-600',
    },
    {
      name: 'Intermediate Master',
      description: 'Completed all Intermediate',
      earned: false,
      icon: Crown,
      color: 'from-gray-300 to-gray-400',
    },
    {
      name: 'Safety Expert',
      description: 'Mastered interlock systems',
      earned: false,
      icon: Shield,
      color: 'from-gray-300 to-gray-400',
    },
    {
      name: 'Elite Coder',
      description: 'Reached Level 10',
      earned: false,
      icon: Award,
      color: 'from-gray-300 to-gray-400',
    },
  ];

  const certificates = [
    {
      title: 'PLC Fundamentals',
      date: 'Completed: Jan 15, 2024',
      level: 'Beginner',
      color: 'from-green-500 to-emerald-600',
    },
    {
      title: 'Intermediate Automation',
      date: 'Completed: Feb 20, 2024',
      level: 'Intermediate',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      title: 'Timer & Counter Mastery',
      date: 'Completed: Mar 5, 2024',
      level: 'Intermediate',
      color: 'from-purple-500 to-pink-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Card className="shadow-xl border-2 border-purple-200 bg-gradient-to-br from-white to-purple-50 mb-8">
          <CardContent className="pt-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
                  AK
                </div>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
                  <Crown className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  Alex Kumar
                </h1>
                <p className="text-gray-600 mb-4">
                  Industrial Automation Enthusiast
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                  <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-base px-4 py-1">
                    Level 7
                  </Badge>
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-base px-4 py-1">
                    2,450 XP
                  </Badge>
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-base px-4 py-1">
                    Top 15%
                  </Badge>
                </div>
                <div className="max-w-md mx-auto md:mx-0">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress to Level 8</span>
                    <span className="text-gray-800 font-semibold">
                      2,450 / 3,000 XP
                    </span>
                  </div>
                  <Progress value={82} className="h-3" />
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center mb-2">
                    <div className="text-3xl font-bold text-green-700">23</div>
                  </div>
                  <div className="text-xs text-gray-600">Problems</div>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center mb-2">
                    <div className="text-3xl font-bold text-orange-700">12</div>
                  </div>
                  <div className="text-xs text-gray-600">Day Streak</div>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center mb-2">
                    <div className="text-3xl font-bold text-purple-700">5</div>
                  </div>
                  <div className="text-xs text-gray-600">Badges</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <Target className="w-10 h-10 text-green-600" />
                <Badge className="bg-green-500">+5 today</Badge>
              </div>
              <div className="text-3xl font-bold text-green-700 mb-1">23</div>
              <div className="text-sm text-gray-600">Problems Solved</div>
            </CardContent>
          </Card>

          <Card className="shadow-lg bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <Flame className="w-10 h-10 text-orange-600" />
                <Badge className="bg-orange-500">Active</Badge>
              </div>
              <div className="text-3xl font-bold text-orange-700 mb-1">12</div>
              <div className="text-sm text-gray-600">Day Learning Streak</div>
            </CardContent>
          </Card>

          <Card className="shadow-lg bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <Zap className="w-10 h-10 text-purple-600" />
                <Badge className="bg-purple-500">Top 15%</Badge>
              </div>
              <div className="text-3xl font-bold text-purple-700 mb-1">
                2,450
              </div>
              <div className="text-sm text-gray-600">Total XP Earned</div>
            </CardContent>
          </Card>

          <Card className="shadow-lg bg-gradient-to-br from-red-50 to-pink-50 border-red-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <Trophy className="w-10 h-10 text-red-600" />
                <Badge className="bg-red-500">Unlocked</Badge>
              </div>
              <div className="text-3xl font-bold text-red-700 mb-1">
                Advanced
              </div>
              <div className="text-sm text-gray-600">Hardest Completed</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-600" />
                Achievements & Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {badges.map((badge) => (
                  <div
                    key={badge.name}
                    className={`relative group cursor-pointer ${
                      !badge.earned && 'opacity-50'
                    }`}
                  >
                    <div
                      className={`w-full aspect-square rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center shadow-lg transform transition-all hover:scale-110`}
                    >
                      <badge.icon
                        className={`w-10 h-10 ${
                          badge.earned ? 'text-white' : 'text-gray-400'
                        }`}
                      />
                      {!badge.earned && (
                        <Lock className="absolute top-2 right-2 w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className="text-center mt-2">
                      <div className="text-xs font-semibold text-gray-700">
                        {badge.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {badge.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Certificates Earned
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {certificates.map((cert, index) => (
                <Card
                  key={index}
                  className={`border-2 bg-gradient-to-r ${cert.color} text-white`}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1">{cert.title}</h3>
                        <p className="text-sm opacity-90 mb-2">{cert.date}</p>
                        <Badge className="bg-white/20 text-white">
                          {cert.level}
                        </Badge>
                      </div>
                      <Award className="w-10 h-10 opacity-80" />
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      View Certificate
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-xl border-2 border-green-200 bg-gradient-to-br from-white to-green-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Leaf className="w-6 h-6 text-green-600" />
              Sustainability Impact Dashboard
            </CardTitle>
            <p className="text-gray-600">
              Your contribution to environmental sustainability through virtual
              learning
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <Zap className="w-10 h-10 opacity-80" />
                    <Badge className="bg-white/20 text-white">-45%</Badge>
                  </div>
                  <div className="text-4xl font-bold mb-2">
                    156
                    <span className="text-lg ml-1">kWh</span>
                  </div>
                  <div className="text-sm opacity-90">Energy Saved</div>
                  <div className="mt-3 text-xs opacity-75">
                    Equivalent to powering a home for 5 days
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <DollarSign className="w-10 h-10 opacity-80" />
                    <Badge className="bg-white/20 text-white">Saved</Badge>
                  </div>
                  <div className="text-4xl font-bold mb-2">
                    $8,450
                  </div>
                  <div className="text-sm opacity-90">Hardware Cost Saved</div>
                  <div className="mt-3 text-xs opacity-75">
                    No expensive PLC equipment needed
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <Droplet className="w-10 h-10 opacity-80" />
                    <Badge className="bg-white/20 text-white">-62%</Badge>
                  </div>
                  <div className="text-4xl font-bold mb-2">
                    89
                    <span className="text-lg ml-1">kg</span>
                  </div>
                  <div className="text-sm opacity-90">CO₂ Emissions Avoided</div>
                  <div className="mt-3 text-xs opacity-75">
                    Equal to planting 4 trees
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <TrendingDown className="w-10 h-10 opacity-80" />
                    <Badge className="bg-white/20 text-white">-78%</Badge>
                  </div>
                  <div className="text-4xl font-bold mb-2">
                    245
                    <span className="text-lg ml-1">hrs</span>
                  </div>
                  <div className="text-sm opacity-90">Lab Usage Reduction</div>
                  <div className="mt-3 text-xs opacity-75">
                    Learn anytime, anywhere
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg text-green-800">
                    SDG Alignment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                      4
                    </div>
                    <div>
                      <div className="font-semibold text-sm">
                        Quality Education
                      </div>
                      <div className="text-xs text-gray-600">
                        Accessible learning for all
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-yellow-600 text-white flex items-center justify-center font-bold">
                      7
                    </div>
                    <div>
                      <div className="font-semibold text-sm">
                        Affordable Clean Energy
                      </div>
                      <div className="text-xs text-gray-600">
                        Reduced energy consumption
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                      12
                    </div>
                    <div>
                      <div className="font-semibold text-sm">
                        Responsible Consumption
                      </div>
                      <div className="text-xs text-gray-600">
                        Sustainable learning practices
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-lg text-blue-800">
                    Environmental Impact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Energy Efficiency</span>
                      <span className="font-semibold text-green-600">
                        92%
                      </span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Cost Reduction</span>
                      <span className="font-semibold text-blue-600">
                        85%
                      </span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Carbon Footprint</span>
                      <span className="font-semibold text-purple-600">
                        78%
                      </span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                    <Download className="w-4 h-4 mr-2" />
                    Download Impact Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
