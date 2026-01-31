import { generateRandomAvatarUrl } from "@/utils/utils";
import {
  Button,
  CloseButton,
  Dialog,
  Field,
  Icon,
  Input,
  Portal,
  Stack,
} from "@chakra-ui/react";
import { PlusIcon } from "lucide-react";
import type React from "react";
import { useState } from "react";

type AddNewFriendProps = {
  onAddFriend: (friendName: string, avatarUrl: string) => void;
};

const AddNewFriend: React.FC<AddNewFriendProps> = ({ onAddFriend }) => {
  const [friendName, setFriendName] = useState<string>("");
  const [avatarUrl, setAvatarUrl] = useState<string>(generateRandomAvatarUrl());

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button alignSelf="flex-start">
          <Icon size="sm">
            <PlusIcon />
          </Icon>
          Add new friend
        </Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Add New Friend</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Stack gap="8" css={{ "--field-label-width": "100px" }}>
                <Field.Root orientation="horizontal" required>
                  <Field.Label>
                    Friend Name <Field.RequiredIndicator />
                  </Field.Label>
                  <Input
                    value={friendName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      setFriendName(e.target.value);
                    }}
                    flex="1"
                  />
                </Field.Root>
                <Field.Root orientation="horizontal" required>
                  <Field.Label>
                    Avatar URL <Field.RequiredIndicator />
                  </Field.Label>
                  <Input
                    value={avatarUrl}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      setAvatarUrl(e.target.value);
                    }}
                    flex="1"
                  />
                </Field.Root>
              </Stack>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline">Cancel</Button>
              </Dialog.ActionTrigger>
              <Dialog.ActionTrigger asChild>
                <Button
                  onClick={() => {
                    onAddFriend(friendName, avatarUrl);
                    // reset states
                    setFriendName("");
                    setAvatarUrl(generateRandomAvatarUrl());
                  }}
                >
                  Save
                </Button>
              </Dialog.ActionTrigger>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default AddNewFriend;
