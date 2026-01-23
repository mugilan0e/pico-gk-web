import { useState } from 'react'

export default function GenerateForm({ onGenerate, loading }) {
    const [modelType, setModelType] = useState('rocket')
    const [rocketParams, setRocketParams] = useState({
        height: 80,
        throatRadius: 12,
        exitRadius: 35,
        wallThickness: 2,
    })
    const [gyroidParams, setGyroidParams] = useState({
        cellSize: 12,
        thickness: 1.5,
        boundingBoxSize: 50,
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        const params = modelType === 'rocket' ? rocketParams : gyroidParams
        onGenerate(modelType, params)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Model Type Selector */}
            <div>
                <label className="block text-sm font-medium text-dark-300 mb-3">
                    Model Type
                </label>
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={() => setModelType('rocket')}
                        className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${modelType === 'rocket'
                                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/50'
                                : 'bg-dark-700/50 text-dark-400 hover:bg-dark-700'
                            }`}
                    >
                        Rocket Nozzle
                    </button>
                    <button
                        type="button"
                        onClick={() => setModelType('gyroid')}
                        className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${modelType === 'gyroid'
                                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/50'
                                : 'bg-dark-700/50 text-dark-400 hover:bg-dark-700'
                            }`}
                    >
                        Gyroid
                    </button>
                </div>
            </div>

            {/* Parameters */}
            <div className="space-y-4">
                {modelType === 'rocket' ? (
                    <>
                        <InputField
                            label="Height (mm)"
                            value={rocketParams.height}
                            onChange={(value) => setRocketParams({ ...rocketParams, height: value })}
                            min={20}
                            max={200}
                        />
                        <InputField
                            label="Throat Radius (mm)"
                            value={rocketParams.throatRadius}
                            onChange={(value) => setRocketParams({ ...rocketParams, throatRadius: value })}
                            min={5}
                            max={50}
                        />
                        <InputField
                            label="Exit Radius (mm)"
                            value={rocketParams.exitRadius}
                            onChange={(value) => setRocketParams({ ...rocketParams, exitRadius: value })}
                            min={10}
                            max={100}
                        />
                        <InputField
                            label="Wall Thickness (mm)"
                            value={rocketParams.wallThickness}
                            onChange={(value) => setRocketParams({ ...rocketParams, wallThickness: value })}
                            min={1}
                            max={10}
                            step={0.5}
                        />
                    </>
                ) : (
                    <>
                        <InputField
                            label="Cell Size (mm)"
                            value={gyroidParams.cellSize}
                            onChange={(value) => setGyroidParams({ ...gyroidParams, cellSize: value })}
                            min={5}
                            max={30}
                        />
                        <InputField
                            label="Thickness (mm)"
                            value={gyroidParams.thickness}
                            onChange={(value) => setGyroidParams({ ...gyroidParams, thickness: value })}
                            min={0.5}
                            max={5}
                            step={0.1}
                        />
                        <InputField
                            label="Bounding Box Size (mm)"
                            value={gyroidParams.boundingBoxSize}
                            onChange={(value) => setGyroidParams({ ...gyroidParams, boundingBoxSize: value })}
                            min={20}
                            max={100}
                        />
                    </>
                )}
            </div>

            {/* Generate Button */}
            <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 px-6 rounded-xl font-medium transition-all duration-300 ${loading
                        ? 'bg-dark-700 text-dark-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white shadow-lg hover:shadow-primary-500/50'
                    }`}
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Generating...
                    </span>
                ) : (
                    'Generate 3D Model'
                )}
            </button>
        </form>
    )
}

function InputField({ label, value, onChange, min, max, step = 1 }) {
    return (
        <div>
            <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-dark-300">{label}</label>
                <span className="text-sm text-primary-400 font-mono">{value}</span>
            </div>
            <input
                type="range"
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                min={min}
                max={max}
                step={step}
                className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
            <div className="flex justify-between text-xs text-dark-500 mt-1">
                <span>{min}</span>
                <span>{max}</span>
            </div>
        </div>
    )
}
