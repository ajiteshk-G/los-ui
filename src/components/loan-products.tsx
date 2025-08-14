import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, Car, User } from 'lucide-react';

const products = [
  {
    name: 'Personal Loan',
    icon: <User className="h-8 w-8 text-primary" />,
    description: 'Flexible personal loans for your unique needs, from vacations to debt consolidation.',
  },
  {
    name: 'Home Loan',
    icon: <Home className="h-8 w-8 text-primary" />,
    description: 'Competitive rates for purchasing or refinancing your dream home.',
  },
  {
    name: 'Car Loan',
    icon: <Car className="h-8 w-8 text-primary" />,
    description: 'Get on the road faster with our straightforward and affordable car loans.',
  },
];

export function LoanProducts() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">Our Loan Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <Card key={product.name} className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                {product.icon}
              </div>
              <CardTitle>{product.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{product.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
