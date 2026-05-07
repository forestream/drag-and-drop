import { Center, css } from '@devup-ui/react'

import {
  DragAndDropItem,
  DragAndDropProvider,
  DragAndDropRoot,
} from './drag-and-drop'

export default function Home() {
  return (
    <DragAndDropProvider>
      <DragAndDropRoot
        className={css({ display: 'flex', gap: '16px', p: '16px' })}
      >
        <DragAndDropItem
          className={css({
            p: '16px',
            boxSize: '100px',
            cursor: 'pointer',
            bg: 'white',
            _hover: {
              borderColor: 'blue',
            },
            border: '1px solid gray',
            borderRadius: '8px',
          })}
        >
          <Center>Item 1</Center>
        </DragAndDropItem>
        <DragAndDropItem
          className={css({
            p: '16px',
            boxSize: '100px',
            cursor: 'pointer',
            bg: 'white',
            _hover: {
              borderColor: 'blue',
            },
            border: '1px solid gray',
            borderRadius: '8px',
          })}
        >
          <Center>Item 2</Center>
        </DragAndDropItem>
        <DragAndDropItem
          className={css({
            p: '16px',
            boxSize: '100px',
            cursor: 'pointer',
            bg: 'white',
            _hover: {
              borderColor: 'blue',
            },
            border: '1px solid gray',
            borderRadius: '8px',
          })}
        >
          <Center>Item 3</Center>
        </DragAndDropItem>
        <DragAndDropItem
          className={css({
            p: '16px',
            boxSize: '100px',
            cursor: 'pointer',
            bg: 'white',
            _hover: {
              borderColor: 'blue',
            },
            border: '1px solid gray',
            borderRadius: '8px',
          })}
        >
          <Center>Item 4</Center>
        </DragAndDropItem>
        <DragAndDropItem
          className={css({
            p: '16px',
            boxSize: '100px',
            cursor: 'pointer',
            bg: 'white',
            _hover: {
              borderColor: 'blue',
            },
            border: '1px solid gray',
            borderRadius: '8px',
          })}
        >
          <Center>Item 5</Center>
        </DragAndDropItem>
      </DragAndDropRoot>
    </DragAndDropProvider>
  )
}
