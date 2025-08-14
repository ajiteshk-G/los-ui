import { Card, CardContent } from '@/components/ui/card';
import { FileText, Fingerprint, CreditCard } from 'lucide-react';

const documents = [
    { name: 'Identity Proof', icon: <Fingerprint className="h-6 w-6 text-accent" />, examples: '(Aadhar Card, PAN Card)' },
    { name: 'Address Proof', icon: <FileText className="h-6 w-6 text-accent" />, examples: '(Utility Bill, Passport)' },
    { name: 'Income Proof', icon: <CreditCard className="h-6 w-6 text-accent" />, examples: '(Salary Slips, Bank Statement)' },
];

export function RequiredDocuments() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">Required Documents</h2>
      <div className="bg-muted p-8 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {documents.map(doc => (
            <Card key={doc.name} className="flex flex-col items-center p-6 text-center shadow-sm">
                <div className="mb-4 bg-accent/10 p-3 rounded-full">{doc.icon}</div>
                <h3 className="text-lg font-semibold">{doc.name}</h3>
                <p className="text-sm text-muted-foreground">{doc.examples}</p>
            </Card>
          ))}
        </div>
        <p className="text-center mt-8 text-sm text-muted-foreground">Please have these documents ready to ensure a smooth application process.</p>
      </div>
    </div>
  );
}
