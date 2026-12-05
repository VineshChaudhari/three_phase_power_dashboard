/* Manufacturer registry for the Electrical Measurements Dashboard.
   Each entry teaches the importer one meter family: the exact column names it exports and the unit its power
   columns use when the header carries none. Nothing here is guessed; every entry names its source.

   How to add a manufacturer (copy an entry below):
     id          short unique id
     name        shown to the user in the File info pop-up
     confidence  'register map' (published channel list) | 'sample file' (real export) | 'manual' (user guide)
     source      URL or document the names were taken from
     units       unit used by the meter's columns when the header has none, e.g. { kW: 'W', kVAR: 'var', kVA: 'VA' }
     aliases     dashboard key -> list of header texts exactly as exported (spelling, case and punctuation do not matter)
   Dashboard keys: VR VY VB (phase voltage)  VRY VYB VBR (line voltage)  IR IY IB (line current)  INm (neutral current)
                   kW kVAR kVA (totals)  PF (total power factor)  Hz (frequency)
   A file is treated as this family when at least three different keys match. */
window.EMFormats = [
  {
    id: 'janitza',
    name: 'Janitza (UMG / B-series)',
    confidence: 'register map',
    source: 'https://www.aggsoft.com/modbus-data-logging/janitza.htm',
    units: { kW: 'W', kVAR: 'var', kVA: 'VA' },
    aliases: {
      VR: ['Voltage L1-N', 'Voltage L1 N'],
      VY: ['Voltage L2-N', 'Voltage L2 N'],
      VB: ['Voltage L3-N', 'Voltage L3 N'],
      VRY: ['Voltage L1-L2', 'Voltage L1 L2'],
      VYB: ['Voltage L2-L3', 'Voltage L2 L3'],
      VBR: ['Voltage L3-L1', 'Voltage L3 L1'],
      IR: ['Apparent current, L1', 'Apparent current, L1-N'],
      IY: ['Apparent current, L2', 'Apparent current, L2-N'],
      IB: ['Apparent current, L3', 'Apparent current, L3-N'],
      INm: ['Vector sum; in=i1+i2+i3'],
      kW: ['Real power L1+L2+L3', 'Sum; psum3=p1+p2+p3', 'Psum3=p1+p2+p3'],
      kVA: ['Apparent power L1+L2+L3', 'Sum; ssum3=s1+s2+s3'],
      kVAR: ['Reactive power L1+L2+L3', 'Sum; qsum3=Q1+Q2+Q3', 'Qsum3=Q1+Q2+Q3 (fundamental comp.)'],
      Hz: ['Measured frequency']
    }
  }
];
