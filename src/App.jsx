import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {ModeToggle} from "@/components/mode-toggle.jsx";

function App() {
    const [count, setCount] = useState(0)

    const resetCount = () => setCount(0)
    const incrementBy5 = () => setCount(count => count + 5)

    return (
        <div className="min-h-screen bg-gradient-to-br  p-8">
            <ModeToggle/>
            <div className="max-w-4xl mx-auto">

                {/* Counter Section */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4">
                            <span className="text-3xl font-bold text-white">{count}</span>
                        </div>
                        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Counter</h2>
                        <p className="text-gray-600">Click the buttons below to interact with the counter</p>
                    </div>

                    {/* Button Controls */}
                    <div className="flex flex-wrap justify-center gap-4">



                        {/* shadcn Button variants */}
                        <Button
                            onClick={() => setCount((count) => count + 1)}
                            variant="default"
                            size="default"
                        >
                            shadcn Default +1
                        </Button>

                        <Button
                            onClick={incrementBy5}
                            variant="secondary"
                            size="default"
                        >
                            +5 Boost
                        </Button>

                        <Button
                            onClick={() => setCount((count) => count - 1)}
                            variant="outline"
                            size="default"
                        >
                            Decrement -1
                        </Button>

                        <Button
                            onClick={resetCount}
                            variant="destructive"
                            size="sm"
                        >
                            Reset Counter
                        </Button>
                    </div>

                    {/* Counter Status */}
                    <div className="mt-6 text-center">
                        {count === 0 && (
                            <p className="text-gray-500">Start counting by clicking any button!</p>
                        )}
                        {count > 0 && count < 10 && (
                            <p className="text-green-600">Great start! Keep going!</p>
                        )}
                        {count >= 10 && count < 50 && (
                            <p className="text-blue-600">You're on a roll! 🎉</p>
                        )}
                        {count >= 50 && (
                            <p className="text-purple-600">Wow! You're a clicking master! 🏆</p>
                        )}
                        {count < 0 && (
                            <p className="text-red-500">Gone negative! Use the reset button to start over.</p>
                        )}
                    </div>
                </div>

                {/* Info Section */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">What's New?</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                            <h4 className="font-medium text-gray-700">shadcn/ui Buttons</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• Multiple button variants (default, secondary, outline, destructive)</li>
                                <li>• Consistent styling and hover effects</li>
                                <li>• Accessible and semantic</li>
                                <li>• Different sizes available</li>
                            </ul>
                        </div>
                        <div className="space-y-3">
                            <h4 className="font-medium text-gray-700">Tailwind CSS Enhancements</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• Responsive design with proper spacing</li>
                                <li>• Gradient backgrounds and shadows</li>
                                <li>• Smooth transitions and hover effects</li>
                                <li>• Modern card-based layout</li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">
                            <code className="bg-white px-2 py-1 rounded text-xs">Edit src/App.tsx</code> and save to test HMR.
                            The shadcn buttons now have meaningful functionality compared to the basic HTML button!
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-12">
                    <p className="text-gray-500 text-sm">
                        Click on the Vite and React logos to learn more
                    </p>
                </div>
            </div>
        </div>
    )
}

export default App