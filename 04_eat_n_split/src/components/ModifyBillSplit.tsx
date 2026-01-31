import type { Friend } from "@/types/Friend";
import {
  Button,
  Card,
  Field,
  Input,
  NativeSelect,
  Stack,
} from "@chakra-ui/react";

type ModifyBillSplitProps = {
  friends: Friend[];
  setFriends: React.Dispatch<React.SetStateAction<Friend[]>>;
  modifyBillSplitForFriendId: string;
};

const ModifyBillSplit = ({
  friends,
  setFriends,
  modifyBillSplitForFriendId,
}: ModifyBillSplitProps) => {
  const friend = friends.find((f) => f.id === modifyBillSplitForFriendId);

  if (!friend) {
    return <div>Friend not found</div>;
  }

  console.log("Modifying bill split for:", friend);
  const { billSplit } = friend;

  return (
    <Card.Root size="lg">
      <Card.Header>
        <Card.Title>Modify bill split for {friend.name}</Card.Title>
      </Card.Header>
      <Card.Body>
        <Stack gap="12" css={{ "--field-label-width": "200px" }}>
          <Field.Root orientation="horizontal">
            <Field.Label>Bill Value (in $)</Field.Label>
            <Input flex="1" variant="subtle" />
          </Field.Root>
          <Field.Root orientation="horizontal">
            <Field.Label>Your expense</Field.Label>
            <Input flex="1" variant="subtle" />
          </Field.Root>
          <Field.Root orientation="horizontal">
            <Field.Label>{friend.name}'s expense</Field.Label>
            <Input flex="1" variant="subtle" />
          </Field.Root>
          <Field.Root orientation="horizontal">
            <Field.Label>Bill paid by</Field.Label>
            <NativeSelect.Root flex="1" variant="subtle">
              <NativeSelect.Field>
                <option value="1">You</option>
                <option value="2">{friend.name}</option>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
          <Button alignSelf="flex-start">Update split</Button>
        </Stack>
      </Card.Body>
    </Card.Root>
  );
};

export default ModifyBillSplit;
