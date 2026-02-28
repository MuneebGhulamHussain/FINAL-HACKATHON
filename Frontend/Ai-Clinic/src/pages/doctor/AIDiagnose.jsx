import { useState } from 'react';
import Layout from '../../components/common/Layout';
import TextAreaField from '../../components/forms/TextAreaField';
import useAxios from '../../hooks/useAxios';
import { BrainCircuit, Sparkles, Send, FileText, Loader } from 'lucide-react';

const AIDiagnose = () => {
  const [symptoms, setSymptoms] = useState('');
  const [aiResult, setAiResult] = useState(null);
  const { loading, sendRequest } = useAxios();

  const handleDiagnose = async (e) => {
    e.preventDefault();
    try {
      const response = await sendRequest({
        url: '/ai/diagnose',
        method: 'POST',
        data: { symptoms }
      });
      setAiResult(response.diagnosis);
    } catch (err) { /* Error handled by hook */ }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-3 border-b pb-4">
          <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
            <BrainCircuit size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-primary">AI Diagnostic Assistant</h1>
            <p className="text-gray-500 text-sm">Powered by Gemini AI - Clinical Insight Tool</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-yellow-500" /> Enter Patient Symptoms
            </h3>
            <form onSubmit={handleDiagnose}>
              <TextAreaField 
                label="Detailed Symptoms"
                placeholder="e.g. Patient has persistent dry cough for 3 days, mild fever 101F, and shortness of breath..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                rows={10}
              />
              <button 
                type="submit"
                disabled={loading || !symptoms}
                className="w-full mt-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? <Loader className="animate-spin" /> : <Send size={18} />}
                Generate AI Diagnosis
              </button>
            </form>
          </div>

          {/* AI Result Section */}
          <div className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-gray-200 min-h-[400px]">
            {aiResult ? (
              <div className="animate-in fade-in duration-500">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-primary flex items-center gap-2">
                    <FileText size={18} /> AI Analysis Report
                  </h3>
                  <button className="text-xs font-bold text-secondary border border-secondary px-2 py-1 rounded hover:bg-secondary hover:text-white transition">
                    Use as Prescription
                  </button>
                </div>
                {/* AI Text Content */}
                <div className="prose prose-blue max-w-none text-gray-700 whitespace-pre-line bg-white p-4 rounded-xl shadow-inner border border-gray-100 h-[320px] overflow-y-auto">
                  {aiResult}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="bg-white p-4 rounded-full shadow-sm">
                  <BrainCircuit size={40} className="text-gray-300" />
                </div>
                <p className="text-gray-400 text-sm max-w-[200px]">
                  Enter symptoms and click generate to see AI-powered medical insights.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AIDiagnose;