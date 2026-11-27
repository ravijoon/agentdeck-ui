import * as React from 'react';
import { Bell, Inbox, Moon, Plus, Search, Sun, Trash2, Settings, Github, ArrowUpRight } from 'lucide-react';
import {
  Alert, Avatar, AvatarGroup, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Checkbox, Dialog, DialogClose, DialogContent, DialogTrigger, EmptyState, Field, IconButton, Input, Kbd, Progress,
  Select, Separator, Skeleton, Spinner, Switch, Table, TBody, TD, TH, THead, TR, Tabs, TabsContent, TabsList, TabsTrigger,
  Textarea, Toast, Tooltip, SegmentedControl, getInitialTheme, setTheme, type Theme,
} from '@/index';

const SECTIONS = ['Buttons', 'Badges', 'Inputs', 'Controls', 'Avatars', 'Cards', 'Tabs', 'Table', 'Feedback', 'Overlays'] as const;
const FULL_KIT_URL = 'https://agentdeck-website.pages.dev';

function Section({ id, title, desc, children }: { id: string; title: string; desc: string; children: React.ReactNode }) {
  return (
    <section id={id.toLowerCase()} className="scroll-mt-20 border-b border-line-subtle py-10 last:border-0">
      <h2 className="text-h4">{title}</h2>
      <p className="mt-1 max-w-2xl text-body-md text-fg-secondary">{desc}</p>
      <div className="mt-6 flex flex-col gap-6">{children}</div>
    </section>
  );
}
const Row = ({ children }: { children: React.ReactNode }) => <div className="flex flex-wrap items-center gap-3">{children}</div>;

export function App() {
  const [theme, setT] = React.useState<Theme>(() => getInitialTheme());
  const [range, setRange] = React.useState<'24h' | '7d' | '30d'>('7d');
  const [checked, setChecked] = React.useState(true);
  React.useEffect(() => setTheme(theme), [theme]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-line-subtle bg-bg-canvas/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
          <span className="grid size-7 place-items-center rounded-md bg-accent-default text-label-sm text-fg-on-accent">A</span>
          <span className="whitespace-nowrap text-label-md">Agentdeck UI</span>
          <Badge tone="accent" className="hidden sm:inline-flex">Open source · MIT</Badge>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <a href="https://github.com/ravijoon/agentdeck-ui"><Github />GitHub</a>
            </Button>
            <IconButton label="Toggle theme" variant="secondary" size="sm" onClick={() => setT(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <Sun /> : <Moon />}
            </IconButton>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl gap-10 px-4">
        <nav className="sticky top-14 hidden h-[calc(100vh-56px)] w-44 shrink-0 flex-col gap-0.5 py-10 md:flex">
          {SECTIONS.map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} className="rounded-sm px-2 py-1.5 text-label-sm text-fg-secondary hover:bg-surface-hover hover:text-fg-primary">{s}</a>
          ))}
        </nav>

        <main className="min-w-0 flex-1 pb-24">
          <div className="py-12">
            <h1 className="text-h1">Base components for calm, data-dense apps</h1>
            <p className="mt-3 max-w-2xl text-body-lg text-fg-secondary">
              25+ React components built on Tailwind CSS and Radix, from the Agentdeck UI kit. Copy them into your app and own the code. Every token has a light and a dark value.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="primary" asChild><a href="#buttons">Browse components</a></Button>
              <Button asChild><a href={FULL_KIT_URL}>Get the full kit<ArrowUpRight /></a></Button>
            </div>
          </div>

          <Section id="Buttons" title="Buttons" desc="Six variants and three sizes. IconButton needs a label for screen readers. asChild renders any element, such as a link.">
            <Row>{(['primary', 'secondary', 'ghost', 'subtle', 'danger', 'link'] as const).map((v) => <Button key={v} variant={v} className="capitalize">{v}</Button>)}</Row>
            <Row>
              <Button variant="primary" size="sm"><Plus />Small</Button>
              <Button variant="primary"><Plus />Medium</Button>
              <Button variant="primary" size="lg"><Plus />Large</Button>
              <Button disabled>Disabled</Button>
              <Button variant="secondary"><Spinner />Saving</Button>
              <IconButton label="Settings" variant="secondary"><Settings /></IconButton>
              <IconButton label="Delete"><Trash2 /></IconButton>
            </Row>
          </Section>

          <Section id="Badges" title="Badges" desc="Six tones in subtle, outline and solid looks, with an optional dot.">
            {(['subtle', 'outline', 'solid'] as const).map((look) => (
              <Row key={look}>{(['neutral', 'accent', 'success', 'warning', 'danger', 'info'] as const).map((t) => <Badge key={t} tone={t} look={look} dot={look === 'subtle'} className="capitalize">{t}</Badge>)}</Row>
            ))}
          </Section>

          <Section id="Inputs" title="Inputs" desc="Input with leading and trailing slots, Textarea, Select and Field for labels, helper text and errors.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Workspace name" helper="Shown to everyone on your team." htmlFor="ws"><Input id="ws" placeholder="Fernway Ops" /></Field>
              <Field label="Search" htmlFor="q"><Input id="q" placeholder="Search…" leading={<Search />} trailing={<Kbd>⌘K</Kbd>} /></Field>
              <Field label="Email" error="Enter a valid email address." htmlFor="em"><Input id="em" aria-invalid defaultValue="mira@" /></Field>
              <Field label="Region" htmlFor="rg"><Select id="rg" defaultValue="us"><option value="us">United States</option><option value="eu">Europe</option></Select></Field>
              <div className="sm:col-span-2"><Field label="Notes" htmlFor="nt"><Textarea id="nt" placeholder="Add context for reviewers" /></Field></div>
            </div>
          </Section>

          <Section id="Controls" title="Controls" desc="Checkbox and Switch on Radix, SegmentedControl, Progress, Spinner, Skeleton, Separator and Kbd.">
            <Row>
              <label className="flex items-center gap-2 text-body-md"><Checkbox checked={checked} onCheckedChange={(v) => setChecked(v === true)} />Email me on failures</label>
              <label className="flex items-center gap-2 text-body-md"><Checkbox checked="indeterminate" />Partial</label>
              <label className="flex items-center gap-2 text-body-md"><Switch defaultChecked />Auto-approve</label>
              <SegmentedControl options={['24h', '7d', '30d']} value={range} onChange={setRange} />
            </Row>
            <div className="grid max-w-md gap-3">
              <Progress value={72} /><Progress value={48} tone="success" /><Progress value={86} tone="warning" /><Progress value={94} tone="danger" />
            </div>
            <Row><Spinner /><Skeleton className="h-4 w-40" /><Skeleton className="h-4 w-24" /><Separator vertical className="h-5" /><Kbd>⌘</Kbd><Kbd>K</Kbd></Row>
          </Section>

          <Section id="Avatars" title="Avatars" desc="Person, agent and team avatars in six sizes, plus a stacked group.">
            <Row>{(['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const).map((s) => <Avatar key={s} initials="MO" size={s} />)}</Row>
            <Row><Avatar type="agent" size="lg" /><Avatar type="team" size="lg" /><Avatar type="team" initials="OP" size="lg" /><AvatarGroup people={['MO', 'PR', 'DW', 'JK', 'LS']} /></Row>
          </Section>

          <Section id="Cards" title="Cards" desc="Card with header, title, description, content and footer slots.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardHeader><CardTitle>Weekly digest</CardTitle><Badge tone="success" dot>Active</Badge></CardHeader>
                <CardContent><CardDescription>A summary of runs, reviews and spend, sent every Monday at 9 AM.</CardDescription></CardContent>
                <CardFooter><Button size="sm" variant="primary">Edit</Button><Button size="sm" variant="ghost">Pause</Button></CardFooter>
              </Card>
              <Card>
                <CardHeader><CardTitle>Monthly budget</CardTitle><span className="text-caption text-fg-tertiary">Resets Dec 1</span></CardHeader>
                <CardContent className="flex flex-col gap-3">
                  <p className="text-h3 tabular">$1,284<span className="text-body-md text-fg-tertiary"> / $2,000</span></p>
                  <Progress value={64} />
                </CardContent>
              </Card>
            </div>
          </Section>

          <Section id="Tabs" title="Tabs" desc="Underline and pill looks, with optional counts.">
            <Tabs defaultValue="all">
              <TabsList><TabsTrigger value="all" count={128}>All</TabsTrigger><TabsTrigger value="open" count={12}>Open</TabsTrigger><TabsTrigger value="closed">Closed</TabsTrigger></TabsList>
              <TabsContent value="all" className="pt-4 text-body-md text-fg-secondary">All items.</TabsContent>
              <TabsContent value="open" className="pt-4 text-body-md text-fg-secondary">Open items.</TabsContent>
              <TabsContent value="closed" className="pt-4 text-body-md text-fg-secondary">Closed items.</TabsContent>
            </Tabs>
            <Tabs defaultValue="day"><TabsList look="pill"><TabsTrigger value="day">Day</TabsTrigger><TabsTrigger value="week">Week</TabsTrigger><TabsTrigger value="month">Month</TabsTrigger></TabsList></Tabs>
          </Section>

          <Section id="Table" title="Table" desc="Dense rows with right-aligned and monospace numeric cells and a selected state.">
            <Table>
              <THead><TR><TH>Member</TH><TH>Role</TH><TH>Status</TH><TH align="right">Seats</TH></TR></THead>
              <TBody>
                {[['MO', 'Mira Okafor', 'Owner', 'success', 'Active', '12'], ['PR', 'Priya Raman', 'Admin', 'success', 'Active', '4'], ['DW', 'Dana Whitfield', 'Member', 'warning', 'Invited', '1']].map(([i, n, r, t, s, c], idx) => (
                  <TR key={n} selected={idx === 1}>
                    <TD><span className="flex items-center gap-2"><Avatar initials={i} size="sm" />{n}</span></TD>
                    <TD className="text-fg-secondary">{r}</TD>
                    <TD><Badge tone={t as 'success' | 'warning'} dot>{s}</Badge></TD>
                    <TD align="right" mono>{c}</TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </Section>

          <Section id="Feedback" title="Feedback" desc="Alert in four tones, Toast and EmptyState.">
            <Alert tone="info" title="Scheduled maintenance">Sunday 2–3 AM UTC. Nothing to do on your side.</Alert>
            <Alert tone="success" title="Changes saved" />
            <Alert tone="warning" title="80% of budget used" action={<Button size="sm">Raise limit</Button>}>You will be notified again at 100%.</Alert>
            <Alert tone="danger" title="Payment failed">Update your card to keep your workspace active.</Alert>
            <Toast tone="success" title="Invite sent" body="Dana will get an email in a minute." />
            <Card><EmptyState icon={<Inbox />} title="No notifications" body="You're all caught up. New activity will show up here." action={<Button variant="primary" size="sm"><Bell />Notification settings</Button>} /></Card>
          </Section>

          <Section id="Overlays" title="Overlays" desc="Dialog (centered or side sheet) and Tooltip, built on Radix with focus handling and Escape to close.">
            <Row>
              <Dialog>
                <DialogTrigger asChild><Button variant="primary">Open dialog</Button></DialogTrigger>
                <DialogContent title="Delete workspace?" description="This removes all data for Fernway Ops. It cannot be undone.">
                  <div className="flex justify-end gap-2"><DialogClose asChild><Button>Cancel</Button></DialogClose><DialogClose asChild><Button variant="danger">Delete</Button></DialogClose></div>
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild><Button>Open side sheet</Button></DialogTrigger>
                <DialogContent side="right" title="Settings" description="Side sheets work well for edit forms.">
                  <Field label="Name" htmlFor="sn"><Input id="sn" defaultValue="Fernway Ops" /></Field>
                </DialogContent>
              </Dialog>
              <Tooltip label="Search" shortcut="⌘K"><IconButton label="Search" variant="secondary"><Search /></IconButton></Tooltip>
            </Row>
          </Section>

          <Card className="mt-6">
            <CardContent className="flex flex-col items-start gap-3 p-6 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="text-h5">Need more than the basics?</p>
                <p className="text-body-md text-fg-secondary">The full Agentdeck kit adds AI and agent components, charts, 130+ screens, industry packs and the Figma file.</p>
              </div>
              <Button variant="primary" asChild><a href={FULL_KIT_URL}>See the full kit<ArrowUpRight /></a></Button>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
