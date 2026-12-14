export interface BlurImageProps {
  placeholder?: "blur";
  blurDataURL?: string;
}

const imageBlurDataByKey = {
  alpine:
    "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAAAQAgCdASoQAAsABABsJYwCw7EDEgSVDuYAAM3w4SnHRV0AsmokINXWnJyh6qfQ4oCSYhSxB0MXB4SCAAA=",
  "ama-dablam":
    "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoQAAsABABsJbACdACCAc3AAP6iTpMTavaN0ZbdYJIklG5FN/1xOhG1buQpvhU6UfVtgClnuLWhlDjRsgsOQAAA",
  annapurna:
    "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACQAQCdASoQAAsABABsJagCdABVCAAA/oOH7xz3dQ03lflwUPHoubT9J6YzET+mt7OIH+JMdN1weM7+MbNzX3pmawi0gCM9vzad4AAA",
  boudha:
    "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADwAQCdASoQAAsABABsJaACdAEJYjNUz8gA/GcF+pMsHbX6iKSLtWtRO4jHvcGIp6KBxc/9mtrSWouHCHfxGPYhBGTrJGnZAAA=",
  canyon:
    "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADQAQCdASoQAAsABABsJaACdADWTBq0AADxOZsdKL3GRxZD7HLRPUQqlaGilNT0Na/cCALwETKM0kBwzd4QY8N80AA=",
  everest:
    "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAQCdASoQAAsABABsJaACdADsoMk6AAD195PnPlRTz0Ix2V+g/0AYDpmy8DlPSd5ueRgrStFZS6B2sgAAAA==",
  gokyo:
    "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoQAAsABABsJbACdH8AGB+4ZoBgAN4s/OgE/rObU6lfJ8dikrVpIMbvSxPfpqSVwDyc92psR+R78d75TBBv+R1xT965h7YKAAA=",
  "guide-instructor":
    "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADwAQCdASoQAAwABABsJYgCdADL9thJeZAA98tuoLDnZ5Qm9oOjVYjz2IliyYvaViEC0+LcN+H8wM9GQSbwHUI329MbHmokZPCH/lQ2MrAAAA==",
  "guide-lead":
    "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAABQAgCdASoMAA8ABABsJaACdAEf3bZDQcNEDQAA/socmAqFIDwScCoPQ6Wt42ANCeaucAsJyvFHrG7rW3KfeOgMkiFUqy/PQAlHwUcjnm9eZT7Ft8qpOjrPqlcAAA==",
  "guide-mountain":
    "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADQAQCdASoQAAwABABsJZQC7ADazXYrAAD+qg0NaXyLaddASw/iH3QyvXgvPXgfg+TDAIrk3yP+X4fkjkfYXhlsdaICnIgSLZmCAAAA",
  "guide-operations":
    "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAwAgCdASoMABAABABsJZgCdAD1db4mTI0AAAD2V/6NdT2CdZd7iAMllPFIGXKvgbjglS0UlrBOZOZEfHnhXDOGFAEZLEU+ZaL5Qx4c4sBQ5UcZ+aGXhWu14+WJ9p1f2AAAAA==",
  "guide-trekking":
    "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADwAQCdASoMABAABABsJQBOgCIEUtMkfUAA/spqwS2qaDj8K9zAuwXrIHZSRvyENdDa9v9Mk9J6Pckc5lCf+wUpaxdXTxdLZymm4ZCI8PfAAA==",
  "island-peak":
    "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAwAgCdASoQAAsABABsJZgCdAEfka153u4gAAD9UgNzkj8xlZmrGvXUvRdcQ4dgIxEhOp31ueIZuFm99MKyBYONoiQVn2W0xPtL+IRD6AAAAA==",
  khumbu:
    "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAQCdASoQAAgABABsJQBOgCFrzqzO7QAA/oPNA/Y859vpel20CvtVUGYHuHKz/O+eCZIAaAA=",
  lakes:
    "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAAAQAgCdASoQAAsABABsJQBOgCHuvZwNRPVAAP7AXCU9+zqScsC+QbliVZc/BXV814vkf02mqfp25xIea3bbuLAA",
  langtang:
    "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAABQAgCdASoQAAsABABsJZACdAEWUv0hSSG3GJgA/qulrZXKWM5/3VF+APTZjNNDbnXWgrjclNLKSMUXZc1ckN4IIdZMVmZWv+oNyJ7fPEAAAA==",
  manaslu:
    "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAQCdASoQAAsABABsJYgCdAELyrmrdIAAzd8jakgceY18CW1miA9fke/HhPJKIzD44jlooAlCdvB5+q0bWb1BXK2bjQkZ/DWXMDl4cO9QKwAA",
  map: "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAABQAgCdASoQAAsABABsJaACdAYvDVcURrCRWAAA/ohOUulgl1opBWsIR1I/HWayPKPcOaYRY9qvfiLDrJVEzDdCrJEWZxvd9NqusvVeZ179Ku4keAYPSpOzmdbYiBkbZYOZYAAA",
  "mera-wide":
    "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAQCdASoQAAgABABsJQBOgCLZbLGnfIAA/svq6XUh+0r8CrCgi7i4e/cIPGjVpNHk62ZoAAA=",
  mera: "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoQAAsABABsJYgCdACnx/RuQAD+eR794VvZZL1NhEIwZxRbdqUB14OL2MVjimjEw6xJ/I5s0TCeDRginMMfBbg8bT8AAA==",
  "mustang-wide":
    "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAQCdASoQAAgABABsJaACw7DskZJIAP5BIzP4iAqQCxRN5zKPHnj3fV5fmdItCIN1iG+shtr93HAA",
  mustang:
    "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoQAAsABABsJbACdACZevHBOtgAyV4WNFuaDEb82BS1GRPC5xOO+2UUZLhbF6xpW8amn60lzHJPn6MJB2lT9hNnhMVoQWe9q7jEL+ULrayfAAAA",
  plateau:
    "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoQAAsABABsJYgCdADz3/CAAAD6DFsWvRVRxXOUntJk3nA9YA3TxFsPl27OZxppfyFAAA==",
  "poon-hill":
    "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAACwAQCdASoQAAsABABsJZgCdADVDxAAAP7o87sqlMVMQNUkrLZ7sI8S4IQZ5FagSTq7OmEMTnnDUaugvxtJCG+aAAA=",
  ridge:
    "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAwAgCdASoQAAsABABsJYgCdAEPAfZJtKyR8ADeYGTiOBcfchgLQQVXu6fn7e6/f312ISQdzKkBvJR7+NT8xSEfYg/cgAAA",
  "sanctuary-wide":
    "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoQAAgABABsJYwC7AERFVJsgAD+id4qAs6zMSor27rynil5r8MTgu2oEezi+jxYKfbgAA==",
  sanctuary:
    "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAQCdASoQAAsABABsJQBWACLZLVaoIcAA9qboNCdSb0aqLL0T1QCP3JpacLndIb0WKDRR8Q1N5AB3VROdBIx+AAA=",
  "trek-briefing":
    "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoQAAsABABsJQBOgB6W8DCeNuAA+5yX4FL7Gpz58GZFovJz8GzinsbBmTRkmumcqM+nE8PV3gEnn/P50RPyEc/a2XFf6cjqNFqTgZfQVX0wIgAA",
  "trek-trail-group":
    "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADQAQCdASoQAAsABABsJQBOgB3tQ+3UAAD88sD5aWHivEl574h1NCYMa1I8h0eUDx3ZRc9Q6YxGrMmx3ZzLpzu3QEquqa6zVIv37l0iAAA=",
  valley:
    "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAQCdASoQAAsABABsJZgCdADdh0o1AswA/t2Pk29z0vrPi2BCSuxaMV1oZaCSy+raxIrz/IIc1lUxKCgOUyIAAAA=",
  walking:
    "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAQAgCdASoQAAsABABsJZgCdADpyfiFGoAAAPY6idcZB5KonvX0aVU9CPlHKY97DldF8sjZMIdB0IKbzxmO1Tj1MjjVhxh4AAA=",
} as const satisfies Record<string, string>;

const isBlurKey = (key: string): key is keyof typeof imageBlurDataByKey =>
  Object.hasOwn(imageBlurDataByKey, key);

export const photoBlurData = (image: string): string | undefined =>
  isBlurKey(image) ? imageBlurDataByKey[image] : undefined;

export const imagePathBlurData = (src: string): string | undefined => {
  const name = /^\/images\/(?<name>[^/.]+)\.webp$/u.exec(src)?.groups?.name;

  return name === undefined ? undefined : photoBlurData(name);
};

export const photoBlurProps = (image: string): BlurImageProps => {
  const blurDataURL = photoBlurData(image);

  return blurDataURL === undefined ? {} : { placeholder: "blur", blurDataURL };
};

export const imagePathBlurProps = (src: string): BlurImageProps => {
  const blurDataURL = imagePathBlurData(src);

  return blurDataURL === undefined ? {} : { placeholder: "blur", blurDataURL };
};
