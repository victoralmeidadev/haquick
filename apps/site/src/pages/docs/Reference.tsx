import { Card, Typography, YStack } from 'haquick/web';
import { Section } from '../../components/Section';
import props from '../../generated/props.json';

type Prop = { name: string; type: string; required: boolean; doc: string };

// Gerado de packages/ui/src/core por scripts/props.mjs; o `pnpm check` falha
// se este arquivo ficar para trás dos tipos.
const REFERENCE = props as Record<string, Prop[]>;

export function PropsSection() {
  return (
    <Section
      title="Referência de props"
      subtitle="Gerada dos tipos do pacote, iguais nas duas plataformas. Além destas, todo componente aceita className e style na web e style no native."
    >
      <YStack gap={5}>
        {Object.entries(REFERENCE).map(([name, list]) => (
          <section key={name} id={`props-${name}`}>
            <YStack gap={2}>
              <Typography variant="h6">{name}</Typography>
              <Card raised={1}>
                <table className="api-table">
                  <thead>
                    <tr>
                      <th>prop</th>
                      <th>tipo</th>
                      <th>descrição</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((p) => (
                      <tr key={p.name}>
                        <td>
                          <code>
                            {p.name}
                            {p.required ? '' : '?'}
                          </code>
                        </td>
                        <td className="props-type">{p.type}</td>
                        <td>{p.doc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </YStack>
          </section>
        ))}
      </YStack>
    </Section>
  );
}
