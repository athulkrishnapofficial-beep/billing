import React, { useState } from 'react';
import { Plus, Trash2, Printer, ShoppingBag, MapPin, Phone } from 'lucide-react';

function App() {
  const [items, setItems] = useState([
    { id: 1, name: '', kilo: '', gram: '' },
    { id: 2, name: '', kilo: '', gram: '' },
    { id: 3, name: '', kilo: '', gram: '' },
    { id: 4, name: '', kilo: '', gram: '' },
    { id: 5, name: '', kilo: '', gram: '' },
    { id: 6, name: '', kilo: '', gram: '' },
    { id: 7, name: '', kilo: '', gram: '' },
    { id: 8, name: '', kilo: '', gram: '' },
  ]);

  // These details are now static (displayed as text, not inputs)
  // You can change the text right here in the code
  const [companyDetails, setCompanyDetails] = useState({
    name: "VIVAHIKA",
    address: "Thiruvathapuram, Kerala, India",
    phone: "+91 96333 26041",
    tagline: "Enter here" // This one remains editable in the UI
  });

  const addItem = () => {
    setItems([...items, { id: Date.now(), name: '', kilo: '', gram: '' }]);
  };

  const deleteItem = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const handleInputChange = (id, field, value) => {
    const newItems = items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    );
    setItems(newItems);
  };

  return (
    <div className="min-h-screen py-8 flex justify-center items-start bg-slate-100 print:bg-white print:py-0 print:m-0">
      
      {/* --- Main Paper Sheet --- */}
      <div className="bg-white w-full max-w-[21cm] min-h-[29.7cm] shadow-xl mx-auto flex flex-col relative print:shadow-none print:w-full print:max-w-none print:min-h-0">
        
        {/* Top Accent Line */}
        <div className="h-2 w-full bg-slate-800 no-print"></div>

        <div className="p-8 md:p-12 print:p-6 flex-grow flex flex-col">
          
          {/* --- Header Section --- */}
          <header className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8 border-b-2 border-slate-800 pb-6">
            
            {/* Logo & Company Info */}
            <div className="w-full md:w-2/3">
              <div className="flex items-center gap-2 mb-4 text-slate-900">
                
                {/* --- EDITABLE TAGLINE INPUT (ONLY THIS IS INPUT) --- */}
                <input 
                  className="text-[10px] font-bold tracking-widest uppercase bg-slate-100 px-2 py-0.5 rounded text-slate-600 focus:outline-none focus:bg-slate-200 focus:text-slate-900 w-auto min-w-[100px] text-right"
                  value={companyDetails.tagline}
                  onChange={(e) => setCompanyDetails({...companyDetails, tagline: e.target.value})}
                  placeholder="TYPE TAGLINE..."
                />

                <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              </div>
              
              {/* --- STATIC COMPANY NAME (Not an input) --- */}
              <h1 className="font-serif text-4xl font-bold text-slate-900 w-full uppercase tracking-tight mb-1">
                {companyDetails.name}
              </h1>
              
              <div className="space-y-1 mt-2">
                {/* --- STATIC ADDRESS (Not an input) --- */}
                <div className="flex items-center gap-2 text-slate-500">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  <p className="text-xs font-medium text-slate-600 tracking-wide">
                    {companyDetails.address}
                  </p>
                </div>

                {/* --- STATIC PHONE (Not an input) --- */}
                <div className="flex items-center gap-2 text-slate-500">
                  <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                  <p className="text-xs font-medium text-slate-600 tracking-wide">
                    {companyDetails.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Date Block */}
            <div className="text-left md:text-right flex flex-col md:items-end w-full md:w-auto">
              <div className="flex flex-col md:items-end">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date Issued</span>
                <p className="text-base font-semibold text-slate-900 pb-1">
                  {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
          </header>

          {/* --- Table Section --- */}
          <div className="w-full mb-8">
            <table className="w-full border-collapse border border-slate-900">
              <thead>
                <tr className="bg-slate-100 print:bg-slate-100">
                  <th className="border border-slate-900 p-2 w-12 text-center font-bold text-xs uppercase tracking-widest text-slate-900">No.</th>
                  <th className="border border-slate-900 p-2 text-left font-bold text-xs uppercase tracking-widest text-slate-900">Item Description</th>
                  <th className="border border-slate-900 p-2 w-24 text-center font-bold text-xs uppercase tracking-widest text-slate-900">KG</th>
                  <th className="border border-slate-900 p-2 w-24 text-center font-bold text-xs uppercase tracking-widest text-slate-900">GM</th>
                  <th className="border border-slate-900 p-2 w-10 no-print"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr 
                    key={item.id} 
                    className="hover:bg-slate-50 print:break-inside-avoid break-inside-avoid"
                  >
                    <td className="border border-slate-900 p-0 text-center text-xs font-mono text-slate-500">
                      <div className="py-2">{(index + 1).toString().padStart(2, '0')}</div>
                    </td>

                    <td className="border border-slate-900 p-0">
                      <input
                        type="text"
                        className="w-full h-full px-3 py-2 text-sm font-medium text-slate-900 bg-transparent focus:outline-none placeholder-slate-300"
                        value={item.name}
                        onChange={(e) => handleInputChange(item.id, 'name', e.target.value)}
                      />
                    </td>

                    <td className="border border-slate-900 p-0">
                      <input
                        type="number"
                        className="w-full h-full px-1 py-2 text-center text-sm font-mono text-slate-900 bg-transparent focus:outline-none placeholder-slate-200"
                        placeholder="0"
                        value={item.kilo}
                        onChange={(e) => handleInputChange(item.id, 'kilo', e.target.value)}
                      />
                    </td>

                    <td className="border border-slate-900 p-0">
                      <input
                        type="number"
                        className="w-full h-full px-1 py-2 text-center text-sm font-mono text-slate-900 bg-transparent focus:outline-none placeholder-slate-200"
                        placeholder="0"
                        value={item.gram}
                        onChange={(e) => handleInputChange(item.id, 'gram', e.target.value)}
                      />
                    </td>

                    <td className="border border-slate-900 p-0 text-center no-print bg-slate-50">
                      <button 
                        onClick={() => deleteItem(item.id)}
                        className="text-slate-300 hover:text-red-600 transition-colors flex items-center justify-center w-full h-full"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 no-print flex justify-start">
              <button 
                onClick={addItem}
                className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 uppercase tracking-wider transition-colors"
              >
                <Plus size={14} /> Add Line Item
              </button>
            </div>
          </div>
          
          {/* --- Remarks & Footer --- */}
          <div className="mt-auto break-inside-avoid print:mt-8">
            <div className="flex flex-col md:flex-row justify-between items-end gap-10">
               <div className="w-full md:w-1/2">
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Remarks</h4>
                  <div className="w-full border border-slate-900 p-2 min-h-[80px]">
                    <textarea 
                      className="w-full h-full bg-transparent resize-none focus:outline-none text-sm text-slate-800 placeholder-slate-300"
                      placeholder="Notes..."
                      rows={3}
                    ></textarea>
                  </div>
               </div>
               
               <div className="text-center w-48 mt-8 md:mt-0">
                  <div className="border-b border-slate-900 mb-2 h-16 w-full"></div>
                  <p className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">Authorized Signature</p>
               </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200 text-center">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Vivahika Caterers & Events</p>
            </div>
          </div>

        </div>
      </div>

      <div className="no-print fixed bottom-8 right-8 z-50">
          <button 
            onClick={() => window.print()}
            className="bg-slate-900 text-white p-4 rounded-full shadow-2xl hover:bg-black hover:scale-105 transition-all duration-300 flex items-center gap-3"
          >
            <Printer size={20} />
            <span className="font-bold text-sm tracking-wide">PRINT</span>
          </button>
      </div>

    </div>
  );
}

export default App;