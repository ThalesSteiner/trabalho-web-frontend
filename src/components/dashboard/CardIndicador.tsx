import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
interface CardIndicadorProps {
  titulo: string;
  valor: string;
}
export function CardIndicador({ titulo, valor }: CardIndicadorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-normal text-muted-foreground">{titulo}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold">{valor}</p>
      </CardContent>
    </Card>
  );
}