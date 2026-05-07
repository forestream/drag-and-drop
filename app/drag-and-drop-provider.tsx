'use client'

import { Box } from '@devup-ui/react'
import clsx from 'clsx'
import {
  ComponentProps,
  createContext,
  RefObject,
  useCallback,
  useContext,
  useRef,
} from 'react'

const DragAndDropContext = createContext<{
  items: RefObject<HTMLElement[]>
  slots: RefObject<Set<HTMLElement>>
  addItem: (item: HTMLElement) => void
  removeItem: (item: HTMLElement) => void
  getDragTarget: () => HTMLElement | null
  setDragTarget: (target: HTMLElement | null) => void
} | null>(null)

export function useDragAndDropContext() {
  const context = useContext(DragAndDropContext)
  if (!context) {
    throw new Error('useDragAndDrop must be used within a DragAndDropProvider')
  }
  return context
}

export function DragAndDropProvider({
  children,
}: {
  children?: React.ReactNode
}) {
  const items = useRef<HTMLElement[]>([])
  const addItem = useCallback((item: HTMLElement) => {
    items.current.push(item)
    items.current.sort(
      (a, b) =>
        Number(a.dataset.dragAndDropIndex ?? 0) -
        Number(b.dataset.dragAndDropIndex ?? 0),
    )
  }, [])
  const removeItem = useCallback((item: HTMLElement) => {
    items.current = items.current.filter((i) => i !== item)
    items.current.sort(
      (a, b) =>
        Number(a.dataset.dragAndDropIndex ?? 0) -
        Number(b.dataset.dragAndDropIndex ?? 0),
    )
  }, [])

  const slots = useRef<Set<HTMLElement>>(new Set())

  const dragTarget = useRef<HTMLElement | null>(null)
  const getDragTarget = useCallback(() => dragTarget.current, [])
  const setDragTarget = useCallback((target: HTMLElement | null) => {
    dragTarget.current = target
  }, [])

  return (
    <DragAndDropContext.Provider
      value={{
        items,
        slots,
        addItem,
        removeItem,
        getDragTarget,
        setDragTarget,
      }}
    >
      {children}
    </DragAndDropContext.Provider>
  )
}

export function DragAndDropRoot({
  className,
  ...props
}: ComponentProps<typeof Box<'div'>>) {
  return <Box className={clsx('drag-and-drop-root', className)} {...props} />
}

export function DragAndDropSlot({
  className,
  ...props
}: ComponentProps<typeof Box<'div'>>) {
  const { slots } = useDragAndDropContext()
  return (
    <Box
      ref={(el) => {
        if (!el) return
        const dragAndDropRoot = el.closest('.drag-and-drop-root')
        if (!dragAndDropRoot)
          throw new Error(
            'DragAndDropSlot must be a descendant of a DragAndDropRoot',
          )
        slots.current.add(el)
        return () => {
          slots.current.delete(el)
        }
      }}
      className={clsx('drag-and-drop-slot', className)}
      {...props}
    />
  )
}

export function DragAndDropItem({
  className,
  ...props
}: ComponentProps<typeof Box<'div'>>) {
  const { addItem, removeItem, getDragTarget, setDragTarget } =
    useDragAndDropContext()
  function handleDrag(event: React.DragEvent<HTMLDivElement>) {
    const target = event.target as HTMLDivElement
    setDragTarget(target)
    target.style.setProperty('opacity', '0')
  }

  return (
    <Box
      ref={(el) => {
        if (!el) return
        const dragAndDropRoot = el.closest('.drag-and-drop-root')
        if (!dragAndDropRoot)
          throw new Error(
            'DragAndDropItem must be a descendant of a DragAndDropRoot',
          )
        const items = dragAndDropRoot.querySelectorAll('.drag-and-drop-item')
        const index = Array.from(items).findIndex((item) => item === el)
        el.dataset.dragAndDropIndex = index.toString()
        el.style.setProperty('order', index.toString())
        addItem(el)
        return () => removeItem(el)
      }}
      className={clsx('drag-and-drop-item', className)}
      draggable={true}
      onDrag={handleDrag}
      onDragEnd={(e) => {
        const target = e.target as HTMLDivElement
        target.style.removeProperty('opacity')
        setDragTarget(null)
      }}
      onDragEnter={(e) => {
        const dragEventTarget = getDragTarget()
        if (!dragEventTarget) return

        const dragEnterEventTarget = e.target as HTMLDivElement
        if (
          !dragEnterEventTarget ||
          !dragEnterEventTarget.classList.contains('drag-and-drop-item')
        )
          return

        if (dragEnterEventTarget === dragEventTarget) return

        const dir =
          Number(dragEnterEventTarget.dataset.dragAndDropIndex) <
          Number(dragEventTarget.dataset.dragAndDropIndex)
            ? 'next'
            : 'prev'

        const dragEventTargetPreviousOrder = Number(
          dragEventTarget.style.getPropertyValue('order'),
        )
        dragEventTarget.dataset.dragAndDropIndex =
          dragEnterEventTarget.dataset.dragAndDropIndex
        dragEventTarget.style.setProperty(
          'order',
          dragEnterEventTarget.style.getPropertyValue('order'),
        )

        const root = dragEnterEventTarget.closest('.drag-and-drop-root')
        const items = root?.querySelectorAll(
          '.drag-and-drop-item',
        ) as NodeListOf<HTMLDivElement>
        if (!items) return
        if (dir === 'next') {
          Array.from(items)
            .filter(
              (item) =>
                item === dragEnterEventTarget ||
                (Number(item.style.getPropertyValue('order')) >
                  Number(
                    dragEnterEventTarget.style.getPropertyValue('order'),
                  ) &&
                  Number(item.style.getPropertyValue('order')) <
                    dragEventTargetPreviousOrder),
            )
            .forEach((item) => {
              item.dataset.dragAndDropIndex = (
                Number(item.dataset.dragAndDropIndex) + 1
              ).toString()
              item.style.setProperty(
                'order',
                (Number(item.style.getPropertyValue('order')) + 1).toString(),
              )
            })
        }
        if (dir === 'prev') {
          Array.from(items)
            .filter(
              (item) =>
                item === dragEnterEventTarget ||
                (Number(item.style.getPropertyValue('order')) <
                  Number(
                    dragEnterEventTarget.style.getPropertyValue('order'),
                  ) &&
                  Number(item.style.getPropertyValue('order')) >
                    dragEventTargetPreviousOrder),
            )
            .forEach((item) => {
              item.dataset.dragAndDropIndex = (
                Number(item.dataset.dragAndDropIndex) - 1
              ).toString()
              item.style.setProperty(
                'order',
                (Number(item.style.getPropertyValue('order')) - 1).toString(),
              )
            })
        }
      }}
      styleOrder={1}
      transition="order 0.3s ease-in-out"
      {...props}
    />
  )
}
