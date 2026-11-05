import { Check, Clock3, UserPlus } from "lucide-react";
import { Button } from "../ui/Button";
import { useToast } from "../ui/toast-context";
import { useAppActions, useAppState } from "../../store/app-context";

export function ConnectButton({ person, size = "xs", variant = "primary", className }) {
  const { connections, sentInvites } = useAppState();
  const { connect, invite, cancelInvite } = useAppActions();
  const toast = useToast();

  const isConnected = connections.includes(person.id);
  const isPending = sentInvites.includes(person.id);

  const handleClick = () => {
    const firstName = person.name.split(" ")[0];

    if (isConnected) {
      connect(person.id);
      toast(`Você removeu ${firstName} das conexões`);
      return;
    }

    if (isPending) {
      cancelInvite(person.id);
      toast("Convite cancelado");
      return;
    }

    invite(person.id);
    toast(`Convite enviado para ${firstName}`);
  };

  if (isPending) {
    return (
      <Button size={size} variant="secondary" className={className} onClick={handleClick}>
        <Clock3 size={14} /> Pendente
      </Button>
    );
  }

  if (isConnected) {
    return (
      <Button size={size} variant="secondary" className={className} onClick={handleClick}>
        <Check size={14} /> Conectado
      </Button>
    );
  }

  return (
    <Button size={size} variant={variant} className={className} onClick={handleClick}>
      <UserPlus size={14} /> Conectar
    </Button>
  );
}
