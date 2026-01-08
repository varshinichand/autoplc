import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Search,
  Filter,
  Clock,
  Hash,
  Zap,
  Lock,
  Play,
  TrendingUp,
  Target,
  Award,
  ArrowRight,
} from 'lucide-react';

type Problem = {
  id: number;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  xp: number;
  successRate: number;
  description: string;
  solved: boolean;
};

const problems: Problem[] = [
  {
    id: 1,
    title: 'Basic Start-Stop motor',
    difficulty: 'Beginner',
    category: 'Timers',
    xp: 50,
    successRate: 92,
    description: 'Create a  Start-Stop motor',
    solved: true,
  },
  {
    id: 2,
    title: 'Motor with Emergency Stop',
    difficulty: 'Beginner',
    category: 'Sequencing',
    xp: 75,
    successRate: 85,
    description: 'Implement a Motor with Emergency Stop',
    solved: true,
  },
  {
    id: 3,
    title: 'Conveyor Belt Interlock',
    difficulty: 'Intermediate',
    category: 'Interlocks',
    xp: 150,
    successRate: 68,
    description: 'Design safety interlocks for a dual-belt system',
    solved: false,
  },
  {
    id: 4,
    title: 'Multi-Timer Sequence',
    difficulty: 'Intermediate',
    category: 'Timers',
    xp: 200,
    successRate: 62,
    description: 'Chain multiple timers for complex sequential operations',
    solved: false,
  },
  {
    id: 5,
    title: 'Production Counter System',
    difficulty: 'Intermediate',
    category: 'Counters',
    xp: 175,
    successRate: 71,
    description: 'Track production with counters and batch controls',
    solved: false,
  },
  {
    id: 6,
    title: 'Advanced Safety System',
    difficulty: 'Advanced',
    category: 'Interlocks',
    xp: 350,
    successRate: 45,
    description: 'Multi-zone safety with emergency stop and lockout',
    solved: false,
  },
  {
    id: 7,
    title: 'Sensor Integration Logic',
    difficulty: 'Advanced',
    category: 'Sensors',
    xp: 400,
    successRate: 38,
    description: 'Process multiple sensor inputs with priority logic',
    solved: false,
  },
  {
    id: 8,
    title: 'Industrial Batch Process',
    difficulty: 'Advanced',
    category: 'Sequencing',
    xp: 500,
    successRate: 28,
    description: 'Full automation of a 5-stage manufacturing process',
    solved: false,
  },
];

const suggestedProblems = problems.slice(2, 5);

export default function Practice() {
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProblems = problems.filter((problem) => {
    const matchesDifficulty =
      selectedDifficulty === 'All' || problem.difficulty === selectedDifficulty;
    const matchesSearch = problem.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesDifficulty && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-500 hover:bg-green-600';
      case 'Intermediate':
        return 'bg-yellow-500 hover:bg-yellow-600';
      case 'Advanced':
        return 'bg-red-500 hover:bg-red-600';
      default:
        return 'bg-gray-500';
    }
  };

  const categories = [
    { name: 'Timers', icon: Clock, count: 12 },
    { name: 'Counters', icon: Hash, count: 8 },
    { name: 'Sensors', icon: Zap, count: 10 },
    { name: 'Interlocks', icon: Lock, count: 15 },
    { name: 'Sequencing', icon: TrendingUp, count: 14 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Practice Problems
          </h1>
          <p className="text-gray-600 text-lg">
            Master PLC programming with adaptive challenges tailored to your
            skill level
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Target className="w-8 h-8 opacity-80" />
                <Badge className="bg-white/20 text-white">+12</Badge>
              </div>
              <div className="text-3xl font-bold mb-1">23</div>
              <div className="text-sm opacity-90">Problems Solved</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Zap className="w-8 h-8 opacity-80" />
                <Badge className="bg-white/20 text-white">Top 15%</Badge>
              </div>
              <div className="text-3xl font-bold mb-1">2,450</div>
              <div className="text-sm opacity-90">Total XP Earned</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-8 h-8 opacity-80" />
                <Badge className="bg-white/20 text-white">78%</Badge>
              </div>
              <div className="text-3xl font-bold mb-1">Advanced</div>
              <div className="text-sm opacity-90">Current Level</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Award className="w-8 h-8 opacity-80" />
                <Badge className="bg-white/20 text-white">New</Badge>
              </div>
              <div className="text-3xl font-bold mb-1">12</div>
              <div className="text-sm opacity-90">Days Streak</div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Suggested for You
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {suggestedProblems.map((problem) => (
              <Card
                key={problem.id}
                className="min-w-[320px] hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-white to-indigo-50 border-indigo-200"
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <Badge className={getDifficultyColor(problem.difficulty)}>
                      {problem.difficulty}
                    </Badge>
                    <Badge className="bg-purple-500">{problem.xp} XP</Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {problem.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      {problem.successRate}% success rate
                    </div>
                    <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                      <Play className="w-3 h-3 mr-1" />
                      Start
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card className="shadow-lg sticky top-6">
              <CardHeader>
                <CardTitle className="text-lg">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => (
                  <Button
                    key={category.name}
                    variant="ghost"
                    className="w-full justify-between hover:bg-indigo-50"
                  >
                    <div className="flex items-center gap-2">
                      <category.icon className="w-4 h-4" />
                      <span>{category.name}</span>
                    </div>
                    <Badge variant="outline">{category.count}</Badge>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <Card className="shadow-lg">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search problems..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Filter className="w-4 h-4" />
                    Filters
                  </Button>
                </div>

                <Tabs
                  defaultValue="All"
                  className="mb-6"
                  onValueChange={setSelectedDifficulty}
                >
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="All">All</TabsTrigger>
                    <TabsTrigger value="Beginner">Beginner</TabsTrigger>
                    <TabsTrigger value="Intermediate">Intermediate</TabsTrigger>
                    <TabsTrigger value="Advanced">Advanced</TabsTrigger>
                  </TabsList>
                </Tabs>

                <div className="space-y-3">
                  {filteredProblems.map((problem) => (
                    <Card
                      key={problem.id}
                      className={`hover:shadow-lg transition-all cursor-pointer border-2 ${
                        problem.solved
                          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
                          : 'hover:border-indigo-300'
                      }`}
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-16 h-16 rounded-lg flex items-center justify-center ${
                              problem.solved
                                ? 'bg-green-500'
                                : 'bg-gradient-to-br from-indigo-500 to-purple-600'
                            }`}
                          >
                            {problem.solved ? (
                              <Award className="w-8 h-8 text-white" />
                            ) : (
                              <Target className="w-8 h-8 text-white" />
                            )}
                          </div>

                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="font-semibold text-lg mb-1">
                                  {problem.title}
                                </h3>
                                <p className="text-sm text-gray-600">
                                  {problem.description}
                                </p>
                              </div>
                              <Button
                                size="sm"
                                className={
                                  problem.solved
                                    ? 'bg-green-600 hover:bg-green-700'
                                    : 'bg-indigo-600 hover:bg-indigo-700'
                                }
                              >
                                {problem.solved ? 'Retry' : 'Solve'}
                                <ArrowRight className="w-4 h-4 ml-1" />
                              </Button>
                            </div>

                            <div className="flex items-center gap-3 mt-3">
                              <Badge
                                className={getDifficultyColor(
                                  problem.difficulty
                                )}
                              >
                                {problem.difficulty}
                              </Badge>
                              <Badge variant="outline">
                                {problem.category}
                              </Badge>
                              <Badge className="bg-purple-500">
                                {problem.xp} XP
                              </Badge>
                              <span className="text-xs text-gray-500 ml-auto">
                                {problem.successRate}% success rate
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
